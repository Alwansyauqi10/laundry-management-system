import { prisma } from "../../../lib/prisma";
import { sendMail } from "../../../lib/mail";
import type {
  ChangeEmailSchema,
  VerifyChangeEmailSchema,
} from "../auth.validation";
import { generateVerificationCode, hashVerificationCode } from "./auth.utils";

async function getEligibleUser(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || user.deletedAt || !user.isVerified) {
    throw new Error("User account is unavailable");
  }
  if (user.provider !== "CREDENTIAL" || !user.password) {
    throw new Error("Email change is unavailable for this account");
  }
  return user;
}

async function checkNewEmail(userId: string, email: string) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing?.id === userId) throw new Error("This is already your email");
  if (existing) throw new Error("Email already exists");
}

async function createChangeRequest(
  userId: string,
  email: string,
  tokenHash: string,
  expiresAt: Date,
) {
  return prisma.$transaction(async (tx) => {
    const now = new Date();
    await tx.emailVerificationToken.updateMany({
      where: { userId, usedAt: null },
      data: { usedAt: now },
    });
    return tx.emailVerificationToken.create({
      data: { userId, newEmail: email, tokenHash, expiresAt },
    });
  });
}

async function sendChangeEmailCode(email: string, name: string, code: string) {
  await sendMail({
    to: email,
    subject: "Verify your new Laundrix email",
    templateName: "change-email.hbs",
    context: { name, verificationCode: code },
  });
}

async function invalidateRequest(id: string) {
  await prisma.emailVerificationToken.updateMany({
    where: { id, usedAt: null },
    data: { usedAt: new Date() },
  });
}

export async function requestChangeEmailService(
  userId: string,
  body: ChangeEmailSchema,
) {
  const user = await getEligibleUser(userId);
  await checkNewEmail(userId, body.email);
  const code = generateVerificationCode();
  const tokenHash = hashVerificationCode(body.email, code);
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
  const record = await createChangeRequest(
    userId,
    body.email,
    tokenHash,
    expiresAt,
  );
  try {
    await sendChangeEmailCode(body.email, user.name, code);
  } catch (error) {
    await invalidateRequest(record.id);
    throw error;
  }
  return { message: "Verification code sent to your new email" };
}

async function findPendingChange(userId: string) {
  return prisma.emailVerificationToken.findFirst({
    where: {
      userId,
      newEmail: { not: null },
      usedAt: null,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: "desc" },
  });
}

async function updateEmail(userId: string, recordId: string, email: string) {
  const now = new Date();
  await prisma.$transaction(async (tx) => {
    const result = await tx.emailVerificationToken.updateMany({
      where: { id: recordId, userId, usedAt: null, expiresAt: { gt: now } },
      data: { usedAt: now },
    });
    if (result.count !== 1) throw new Error("Invalid or expired code");
    await tx.user.update({ where: { id: userId }, data: { email } });
  });
}

export async function verifyChangeEmailService(
  userId: string,
  body: VerifyChangeEmailSchema,
) {
  await getEligibleUser(userId);
  const record = await findPendingChange(userId);
  if (!record?.newEmail) throw new Error("No pending email change");
  const tokenHash = hashVerificationCode(record.newEmail, body.code);
  if (tokenHash !== record.tokenHash) {
    throw new Error("Invalid verification code");
  }
  await updateEmail(userId, record.id, record.newEmail);
  return { message: "Email changed successfully. Please log in again." };
}
