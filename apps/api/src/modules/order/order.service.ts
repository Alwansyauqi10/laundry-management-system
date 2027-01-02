import { randomUUID } from "node:crypto";
import { OrderStatus, Prisma } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";
import type {
  CreateOrderSchema,
  GetOrdersQuerySchema,
} from "./order.validation";
import { validateOutletDistance } from "./order.utils";

const generateInvoiceNumber = () =>
  `LDX-${Date.now()}-${randomUUID().slice(0, 8).toUpperCase()}`;

const getOwnedAddress = async (userId: string, addressId: string) => {
  const address = await prisma.address.findFirst({
    where: { id: addressId, userId, deletedAt: null },
  });

  if (!address) throw new Error("Address not found");
  return address;
};

const getActiveOutlet = async (outletId: string) => {
  const outlet = await prisma.outlet.findFirst({
    where: { id: outletId, deletedAt: null },
  });

  if (!outlet) throw new Error("Outlet not found");
  return outlet;
};

const createOrderTransaction = async (
  userId: string,
  data: CreateOrderSchema,
) => {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.create({
      data: {
        invoiceNumber: generateInvoiceNumber(),
        customerId: userId,
        addressId: data.addressId,
        pickupRecipientName: data.pickupRecipientName,
        outletId: data.outletId,
        pickupScheduleAt: data.pickupScheduleAt,
        notes: data.notes,
        status: OrderStatus.WAITING_FOR_PICKUP,
      },
    });

    await tx.orderStatusHistory.create({
      data: {
        orderId: order.id,
        changedById: userId,
        status: OrderStatus.WAITING_FOR_PICKUP,
      },
    });

    return order;
  });
};

export const createOrderService = async (
  userId: string,
  data: CreateOrderSchema,
) => {
  const address = await getOwnedAddress(userId, data.addressId);
  const outlet = await getActiveOutlet(data.outletId);

  validateOutletDistance(address, outlet);
  return createOrderTransaction(userId, data);
};

const buildOrderFilter = (
  userId: string,
  query: GetOrdersQuerySchema,
): Prisma.OrderWhereInput => {
  const where: Prisma.OrderWhereInput = { customerId: userId };

  if (query.search) {
    where.invoiceNumber = {
      contains: query.search,
      mode: "insensitive",
    };
  }

  if (query.startDate || query.endDate) {
    where.createdAt = {
      gte: query.startDate,
      lte: query.endDate,
    };
  }

  return where;
};

export const getOrdersService = async (
  userId: string,
  query: GetOrdersQuerySchema,
) => {
  const { page, limit } = query;
  const where = buildOrderFilter(userId, query);

  const [orders, totalItems] = await prisma.$transaction([
    prisma.order.findMany({
      where,
      include: {
        address: true,
        outlet: true,
      },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.order.count({ where }),
  ]);

  return {
    orders,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalItems / limit),
      totalItems,
      limit,
    },
  };
};

export const getOrderByIdService = async (userId: string, orderId: string) => {
  const order = await prisma.order.findFirst({
    where: {
      id: orderId,
      customerId: userId,
    },
    include: {
      address: true,
      outlet: true,
      items: { include: { laundryItem: true } },
      payments: true,
      statusHistories: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!order) throw new Error("Order not found");
  return order;
};
