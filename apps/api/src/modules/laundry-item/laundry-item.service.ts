import { LaundryItem, Prisma } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";
import { ApiError } from "../../utils/api-error";
import type {
  CreateLaundryItemSchema,
  GetLaundryItemsQuerySchema,
  UpdateLaundryItemSchema,
} from "./laundry-item.validation";

const formatLaundryItem = (laundryItem: LaundryItem) => {
  return {
    id: laundryItem.id,
    code: laundryItem.code,
    name: laundryItem.name,
    createdAt: laundryItem.createdAt,
  };
};

const getLaundryItem = async (id: string) => {
  const laundryItem = await prisma.laundryItem.findFirst({
    where: {
      id: id,
      deletedAt: null,
    },
  });

  if (!laundryItem) {
    throw new ApiError("Laundry item not found", 404);
  }

  return laundryItem;
};

const checkCodeAvailable = async (code: string, currentItemId: string) => {
  const existingItem = await prisma.laundryItem.findUnique({
    where: { code: code },
  });

  if (existingItem && existingItem.id !== currentItemId) {
    throw new ApiError("Laundry item code is already used", 409);
  }
};

export const getLaundryItemsService = async (
  query: GetLaundryItemsQuerySchema,
) => {
  const where: Prisma.LaundryItemWhereInput = {
    deletedAt: null,
  };

  if (query.search !== "") {
    where.OR = [
      { name: { contains: query.search, mode: "insensitive" } },
      { code: { contains: query.search, mode: "insensitive" } },
    ];
  }

  const orderBy: Prisma.LaundryItemOrderByWithRelationInput = {};
  orderBy[query.sortBy] = query.sortOrder;

  const laundryItems = await prisma.laundryItem.findMany({
    where: where,
    orderBy: orderBy,
    skip: (query.page - 1) * query.take,
    take: query.take,
  });

  const total = await prisma.laundryItem.count({
    where: where,
  });

  const formattedItems = [];

  for (const laundryItem of laundryItems) {
    formattedItems.push(formatLaundryItem(laundryItem));
  }

  return {
    data: formattedItems,
    meta: {
      page: query.page,
      take: query.take,
      total: total,
      totalPages: Math.ceil(total / query.take),
    },
  };
};

export const getLaundryItemByIdService = async (id: string) => {
  const laundryItem = await getLaundryItem(id);

  return formatLaundryItem(laundryItem);
};

export const createLaundryItemService = async (
  data: CreateLaundryItemSchema,
) => {
  await checkCodeAvailable(data.code, "");

  const laundryItem = await prisma.laundryItem.create({
    data: {
      code: data.code,
      name: data.name,
    },
  });

  return formatLaundryItem(laundryItem);
};

export const updateLaundryItemService = async (
  id: string,
  data: UpdateLaundryItemSchema,
) => {
  await getLaundryItem(id);

  if (data.code !== undefined) {
    await checkCodeAvailable(data.code, id);
  }

  const updatedItem = await prisma.laundryItem.update({
    where: { id: id },
    data: {
      code: data.code,
      name: data.name,
    },
  });

  return formatLaundryItem(updatedItem);
};

export const deleteLaundryItemService = async (id: string) => {
  await getLaundryItem(id);

  await prisma.laundryItem.update({
    where: { id: id },
    data: {
      deletedAt: new Date(),
    },
  });

  return { message: "Laundry item deleted successfully" };
};
