import argon2 from "argon2";
import { prisma } from "../../../lib/prisma";
import type { LoginSchema } from "../auth.validation";

async function findLoginUser(email: string) {
  return prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
  });
}

type LoginUser = NonNullable<Awaited<ReturnType<typeof findLoginUser>>>;

function checkLoginUser(user: LoginUser | null) {
  if (!user || user.deletedAt) {
    throw new Error("Invalid email or password");
  }
  if (!user.isVerified) {
    throw new Error("Please verify your email before logging in");
  }
  if (!user.password || user.provider !== "CREDENTIAL") {
    throw new Error("This account uses social login");
  }
  return user;
}

export async function loginService(body: LoginSchema) {
  const foundUser = await findLoginUser(body.email);
  const user = checkLoginUser(foundUser);
  const valid = await argon2.verify(user.password!, body.password);
  if (!valid) throw new Error("Invalid email or password");
  return {
    message: "Login successful",
    user: { id: user.id, name: user.name, email: user.email },
  };
}

const currentUserSelect = {
  id: true,
  name: true,
  email: true,
  phone: true,
  avatar: true,
  role: true,
  isVerified: true,
  provider: true,
  deletedAt: true,
};

async function findCurrentUser(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: currentUserSelect,
  });
}

function checkCurrentUser(user: Awaited<ReturnType<typeof findCurrentUser>>) {
  if (!user || user.deletedAt || !user.isVerified) {
    throw new Error("User account is unavailable");
  }
}

export async function getCurrentUserService(userId: string) {
  const user = await findCurrentUser(userId);
  checkCurrentUser(user);
  const { deletedAt, ...profile } = user!;
  return profile;
}
