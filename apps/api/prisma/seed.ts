import "dotenv/config";
import argon2 from "argon2";
import { Role } from "../src/generated/prisma/client";
import { prisma } from "../src/lib/prisma";

const createUserIfMissing = async (
  name: string,
  email: string,
  password: string,
  role: Role,
) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: email },
  });

  if (existingUser) {
    console.log(email + " already exists");
    return;
  }

  const hashedPassword = await argon2.hash(password);

  await prisma.user.create({
    data: {
      name: name,
      email: email,
      password: hashedPassword,
      role: role,
      isVerified: true,
    },
  });

  console.log(email + " created");
};

const main = async () => {
  await createUserIfMissing(
    "Super Admin",
    "superadmin@laundrix.com",
    "Admin12345",
    "SUPER_ADMIN",
  );

  await createUserIfMissing(
    "Test Customer",
    "customer@laundrix.com",
    "Customer12345",
    "CUSTOMER",
  );
};

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });