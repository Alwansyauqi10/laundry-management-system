import argon2 from "argon2";
import { prisma } from "../../../../lib/prisma";
import type { ChangePasswordSchema } from "../auth.validation";

async function findPasswordUser(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
  });
}

async function verifyCurrentPassword(
  password: string,
  currentPassword: string,
) {
  return argon2.verify(password, currentPassword);
}

async function saveNewPassword(userId: string, password: string) {
  const passwordHash = await argon2.hash(password);

  await prisma.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: userId },
      data: { password: passwordHash },
    });

    await tx.passwordResetToken.updateMany({
      where: { userId, usedAt: null },
      data: { usedAt: new Date() },
    });
  });
}

export async function changePasswordService(
  userId: string,
  body: ChangePasswordSchema,
) {
  const user = await findPasswordUser(userId);

  if (!user || user.deletedAt || !user.isVerified) {
    throw new Error("User account is unavailable");
  }

  if (user.provider !== "CREDENTIAL" || !user.password) {
    throw new Error("Password change is unavailable for this account");
  }

  const isPasswordValid = await verifyCurrentPassword(
    user.password,
    body.currentPassword,
  );

  if (!isPasswordValid) {
    throw new Error("Current password is incorrect");
  }

  await saveNewPassword(userId, body.newPassword);

  return { message: "Password changed successfully" };
}
