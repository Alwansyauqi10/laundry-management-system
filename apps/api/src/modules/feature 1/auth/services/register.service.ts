import { prisma } from "../../../../lib/prisma";
import { sendMail } from "../../../../lib/feature 1/mail";
import type { RegisterSchema } from "../auth.validation";
import { generateVerificationCode, hashVerificationCode } from "./auth.utils";

async function checkEmailExists(email: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (user) throw new Error("Email already exists!");
}

function getCustomerData(
  body: RegisterSchema,
  tokenHash: string,
  expiresAt: Date,
) {
  return {
    name: body.name,
    email: body.email,
    role: "CUSTOMER" as const,
    provider: "CREDENTIAL" as const,
    isVerified: false,
    emailVerificationTokens: {
      create: { tokenHash, expiresAt },
    },
  };
}

async function createCustomer(
  body: RegisterSchema,
  tokenHash: string,
  expiresAt: Date,
) {
  return prisma.user.create({
    data: getCustomerData(body, tokenHash, expiresAt),
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isVerified: true,
    },
  });
}

async function sendVerificationEmail(
  email: string,
  name: string,
  code: string,
) {
  await sendMail({
    to: email,
    subject: "Verify your Laundrix account",
    templateName: "verify-email.hbs",
    context: { name, verificationCode: code },
  });
}

export async function registerService(body: RegisterSchema) {
  await checkEmailExists(body.email);
  const code = generateVerificationCode();
  const tokenHash = hashVerificationCode(body.email, code);
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
  const user = await createCustomer(body, tokenHash, expiresAt);
  await sendVerificationEmail(body.email, body.name, code);
  return { message: "Register success", user };
}
