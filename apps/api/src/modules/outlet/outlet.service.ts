import { Outlet, Prisma } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";
import { ApiError } from "../../utils/api-error";
import type {
  CreateOutletSchema,
  GetOutletsQuerySchema,
  UpdateOutletSchema,
} from "./outlet.validation";

const formatOutlet = (outlet: Outlet) => {
  return {
    id: outlet.id,
    code: outlet.code,
    name: outlet.name,
    address: outlet.address,
    latitude: Number(outlet.latitude),
    longitude: Number(outlet.longitude),
    serviceRadiusKm: Number(outlet.serviceRadiusKm),
    pricePerKg: Number(outlet.pricePerKg),
    phone: outlet.phone,
    createdAt: outlet.createdAt,
  };
};

const getOutlet = async (id: string) => {
  const outlet = await prisma.outlet.findFirst({
    where: {
      id: id,
      deletedAt: null,
    },
  });

  if (!outlet) {
    throw new ApiError("Outlet not found", 404);
  }

  return outlet;
};

const checkCodeAvailable = async (code: string, currentOutletId: string) => {
  const existingOutlet = await prisma.outlet.findUnique({
    where: { code: code },
  });

  if (existingOutlet && existingOutlet.id !== currentOutletId) {
    throw new ApiError("Outlet code is already used", 409);
  }
};

export const getOutletsService = async (query: GetOutletsQuerySchema) => {
  const where: Prisma.OutletWhereInput = {
    deletedAt: null,
  };

  if (query.search !== "") {
    where.OR = [
      { name: { contains: query.search, mode: "insensitive" } },
      { code: { contains: query.search, mode: "insensitive" } },
      { address: { contains: query.search, mode: "insensitive" } },
    ];
  }

  const orderBy: Prisma.OutletOrderByWithRelationInput = {};
  orderBy[query.sortBy] = query.sortOrder;

  const outlets = await prisma.outlet.findMany({
    where: where,
    orderBy: orderBy,
    skip: (query.page - 1) * query.take,
    take: query.take,
  });

  const total = await prisma.outlet.count({
    where: where,
  });

  const formattedOutlets = [];

  for (const outlet of outlets) {
    formattedOutlets.push(formatOutlet(outlet));
  }

  return {
    data: formattedOutlets,
    meta: {
      page: query.page,
      take: query.take,
      total: total,
      totalPages: Math.ceil(total / query.take),
    },
  };
};

export const getOutletByIdService = async (id: string) => {
  const outlet = await getOutlet(id);

  return formatOutlet(outlet);
};

export const createOutletService = async (data: CreateOutletSchema) => {
  await checkCodeAvailable(data.code, "");

  const outlet = await prisma.outlet.create({
    data: {
      code: data.code,
      name: data.name,
      address: data.address,
      latitude: String(data.latitude),
      longitude: String(data.longitude),
      serviceRadiusKm: String(data.serviceRadiusKm),
      pricePerKg: BigInt(data.pricePerKg),
      phone: data.phone,
    },
  });

  return formatOutlet(outlet);
};

export const updateOutletService = async (
  id: string,
  data: UpdateOutletSchema,
) => {
  await getOutlet(id);

  const updateData: Prisma.OutletUpdateInput = {
    name: data.name,
    address: data.address,
    phone: data.phone,
  };

  if (data.code !== undefined) {
    await checkCodeAvailable(data.code, id);
    updateData.code = data.code;
  }

  if (data.latitude !== undefined) {
    updateData.latitude = String(data.latitude);
  }

  if (data.longitude !== undefined) {
    updateData.longitude = String(data.longitude);
  }

  if (data.serviceRadiusKm !== undefined) {
    updateData.serviceRadiusKm = String(data.serviceRadiusKm);
  }

  if (data.pricePerKg !== undefined) {
    updateData.pricePerKg = BigInt(data.pricePerKg);
  }

  const updatedOutlet = await prisma.outlet.update({
    where: { id: id },
    data: updateData,
  });

  return formatOutlet(updatedOutlet);
};

export const deleteOutletService = async (id: string) => {
  await getOutlet(id);

  await prisma.outlet.update({
    where: { id: id },
    data: {
      deletedAt: new Date(),
    },
  });

  return { message: "Outlet deleted successfully" };
};