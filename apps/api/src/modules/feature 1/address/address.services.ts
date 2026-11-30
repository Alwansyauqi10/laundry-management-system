import { prisma } from "../../../lib/prisma";
import type { CreateAddressSchema } from "./address.validation";

export const createAddressService = async (
  userId: string,
  data: CreateAddressSchema,
) => {
  const count = await prisma.address.count({
    where: { userId, deletedAt: null },
  });
  const isPrimary = data.isPrimary || count === 0;

  if (isPrimary) {
    await prisma.address.updateMany({
      where: { userId, deletedAt: null },
      data: { isPrimary: false },
    });
  }

  return prisma.address.create({
    data: { ...data, userId, isPrimary },
  });
};

export const getAddressesService = (userId: string) =>
  prisma.address.findMany({
    where: { userId, deletedAt: null },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "desc" }],
  });

export const deleteAddressService = async (
  userId: string,
  addressId: string,
) => {
  const result = await prisma.address.updateMany({
    where: { id: addressId, userId, deletedAt: null },
    data: { deletedAt: new Date(), isPrimary: false },
  });

  if (result.count === 0) {
    throw new Error("Address not found");
  }

  return { message: "Address deleted successfully" };
};
