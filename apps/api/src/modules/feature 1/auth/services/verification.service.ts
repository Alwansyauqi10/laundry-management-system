import argon2 from "argon2";
import { prisma } from "../../../../lib/prisma";
import type { VerifyEmailSchema } from "../auth.validation";
import { hashVerificationCode } from "./auth.utils";

async function findVerificationCode(tokenHash: string) {
  return prisma.emailVerificationToken.findUnique({
    where: { tokenHash },
    include: { user: true },
  });
}

type VerificationRecord = NonNullable<
  Awaited<ReturnType<typeof findVerificationCode>>
>;

function checkVerificationCode(record: VerificationRecord) {
  if (record.usedAt) throw new Error("Code already used");
  if (record.expiresAt < new Date()) {
    throw new Error("Verification code expired");
  }
  if (record.user.isVerified) {
    throw new Error("Email already verified");
  }
}

async function saveVerifiedUser(
  record: VerificationRecord,
  passwordHash: string,
) {
  const now = new Date();
  await prisma.$transaction(async (tx) => {
    const result = await tx.emailVerificationToken.updateMany({
      where: { id: record.id, usedAt: null, expiresAt: { gt: now } },
      data: { usedAt: now },
    });
    if (result.count !== 1) throw new Error("Invalid or expired code");
    await tx.user.update({
      where: { id: record.userId },
      data: { password: passwordHash, isVerified: true },
    });
  });
}

export async function verifyEmailService(body: VerifyEmailSchema) {
  const tokenHash = hashVerificationCode(body.email, body.code);
  const record = await findVerificationCode(tokenHash);
  if (!record) throw new Error("Invalid verification code");
  checkVerificationCode(record);
  const passwordHash = await argon2.hash(body.password);
  await saveVerifiedUser(record, passwordHash);
  return { message: "Email verified successfully. Please log in." };
}
