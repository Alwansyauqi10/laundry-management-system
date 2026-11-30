import argon2 from "argon2";
import { prisma } from "../../../../lib/prisma";
import { sendMail } from "../../../../lib/feature 1/mail";
import { ForgotPasswordSchema, ResetPasswordSchema } from "../auth.validation";
import { generateResetToken, hashResetToken } from "./password-reset.utils";
import { Prisma } from "../../../../generated/prisma/client";

const resetExpiry = 15 * 60 * 1000;

const genericMessage =
  "If an eligible account exists, a reset link will be sent.";

async function findResetUser(email: string) {
  return prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
  });
}

type ResetUser = NonNullable<Awaited<ReturnType<typeof findResetUser>>>;

function canResetPassword(user: Awaited<ReturnType<typeof findResetUser>>) {
  return Boolean(
    user &&
    !user.deletedAt &&
    user.isVerified &&
    user.provider === "CREDENTIAL" &&
    user.password,
  );
}

async function saveResetToken(userId: string, tokenHash: string) {
  const expiresAt = new Date(Date.now() + resetExpiry);
  await prisma.$transaction(async (tx) => {
    await tx.passwordResetToken.updateMany({
      where: { userId, usedAt: null },
      data: { usedAt: new Date() },
    });
    await tx.passwordResetToken.create({
      data: { userId, tokenHash, expiresAt },
    });
  });
}

async function sendResetEmail(email: string, name: string, token: string) {
  const baseUrl = process.env.FRONTEND_URL;
  if (!baseUrl) throw new Error("FRONTEND_URL is not configured");

  const resetUrl = `${baseUrl}/confirm-reset-password?token=${token}`;

  await sendMail({
    to: email,
    subject: "Reset your Laundrix password",
    templateName: "reset-password.hbs",
    context: { name, resetUrl },
  });
}

async function createResetRequest(user: ResetUser) {
  const token = generateResetToken();
  const tokenHash = hashResetToken(token);
  await saveResetToken(user.id, tokenHash);
  try {
    await sendResetEmail(user.email, user.name, token);
  } catch (error) {
    await prisma.passwordResetToken.updateMany({
      where: { tokenHash, usedAt: null },
      data: { usedAt: new Date() },
    });
    throw error;
  }
}

export async function forgotPasswordService(body: ForgotPasswordSchema) {
  const user = await findResetUser(body.email);
  if (!canResetPassword(user)) return { message: genericMessage };
  await createResetRequest(user!);
  return { message: genericMessage };
}

async function findResetRecord(tokenHash: string) {
  return prisma.passwordResetToken.findUnique({
    where: { tokenHash },
    include: { user: true },
  });
}

type ResetRecord = NonNullable<Awaited<ReturnType<typeof findResetRecord>>>;

function checkResetRecord(record: ResetRecord | null) {
  if (
    !record ||
    record.usedAt ||
    record.expiresAt <= new Date() ||
    record.user.deletedAt ||
    !record.user.isVerified ||
    record.user.provider !== "CREDENTIAL" ||
    !record.user.password
  ) {
    throw new Error("Invalid or expired reset link");
  }
}

async function consumeResetToken(
  tx: Prisma.TransactionClient,
  record: ResetRecord,
) {
  const result = await tx.passwordResetToken.updateMany({
    where: {
      id: record.id,
      usedAt: null,
      expiresAt: { gt: new Date() },
    },
    data: { usedAt: new Date() },
  });
  if (result.count !== 1) {
    throw new Error("Reset link has already been used or expired");
  }
}

async function updatePasswordAndInvalidate(
  tx: Prisma.TransactionClient,
  record: ResetRecord,
  passwordHash: string,
) {
  await tx.user.update({
    where: { id: record.userId },
    data: { password: passwordHash },
  });
  await tx.passwordResetToken.updateMany({
    where: { userId: record.userId, usedAt: null },
    data: { usedAt: new Date() },
  });
}

async function saveNewPassword(record: ResetRecord, passwordHash: string) {
  await prisma.$transaction(async (tx) => {
    await consumeResetToken(tx, record);
    await updatePasswordAndInvalidate(tx, record, passwordHash);
  });
}

export async function resetPasswordService(body: ResetPasswordSchema) {
  const record = await findResetRecord(hashResetToken(body.token));
  checkResetRecord(record);
  const passwordHash = await argon2.hash(body.password);
  await saveNewPassword(record!, passwordHash);
  return { message: "Password reset successfully. Please log in." };
}
