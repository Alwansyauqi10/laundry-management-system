import { EmployeeStatus, Prisma } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";
import type { AuthUser } from "../../middlewares/auth";
import { ApiError } from "../../utils/api-error";
import type { GetAdminOrdersQuerySchema } from "./admin-order.validation";

interface OrderStep {
  step: string;
  employeeName: string;
  status: string;
  startedAt: Date;
  completedAt: Date | null;
}

const ONE_DAY_IN_MS = 24 * 60 * 60 * 1000;

const getAdminOutletId = async (userId: string) => {
  const assignment = await prisma.employeeAssignment.findFirst({
    where: {
      userId: userId,
      status: EmployeeStatus.ACTIVE,
    },
  });

  if (!assignment) {
    throw new ApiError("You are not assigned to any outlet", 403);
  }

  return assignment.outletId;
};

const buildOrderFilter = async (
  query: GetAdminOrdersQuerySchema,
  user: AuthUser,
) => {
  const where: Prisma.OrderWhereInput = {};

  if (user.role === "OUTLET_ADMIN") {
    where.outletId = await getAdminOutletId(user.id);
  } else if (query.outletId) {
    where.outletId = query.outletId;
  }

  if (query.status) {
    where.status = query.status;
  }

  if (query.search !== "") {
    const nameFilter: Prisma.UserWhereInput = {
      name: { contains: query.search, mode: "insensitive" },
    };

    where.OR = [
      { invoiceNumber: { contains: query.search, mode: "insensitive" } },
      { customer: nameFilter },
      { pickup: { driver: nameFilter } },
      { stationProcessings: { some: { worker: nameFilter } } },
      { delivery: { driver: nameFilter } },
    ];
  }

  if (query.date) {
    const startOfDay = new Date(query.date + "T00:00:00+07:00");
    const endOfDay = new Date(startOfDay.getTime() + ONE_DAY_IN_MS);
    const dateRange = { gte: startOfDay, lt: endOfDay };

    where.AND = [
      {
        OR: [
          { createdAt: dateRange },
          { pickup: { startedAt: dateRange } },
          { stationProcessings: { some: { startedAt: dateRange } } },
          { delivery: { startedAt: dateRange } },
        ],
      },
    ];
  }

  return where;
};

export const getAdminOrdersService = async (
  query: GetAdminOrdersQuerySchema,
  user: AuthUser,
) => {
  const where = await buildOrderFilter(query, user);

  const orders = await prisma.order.findMany({
    where: where,
    orderBy: { createdAt: "desc" },
    skip: (query.page - 1) * query.take,
    take: query.take,
    select: {
      id: true,
      invoiceNumber: true,
      status: true,
      confirmedAt: true,
      createdAt: true,
      customer: { select: { name: true } },
      outlet: { select: { id: true, name: true } },
      pickup: {
        select: {
          status: true,
          startedAt: true,
          completedAt: true,
          driver: { select: { name: true } },
        },
      },
      stationProcessings: {
        orderBy: { startedAt: "asc" },
        select: {
          station: true,
          status: true,
          startedAt: true,
          completedAt: true,
          worker: { select: { name: true } },
        },
      },
      delivery: {
        select: {
          status: true,
          startedAt: true,
          completedAt: true,
          driver: { select: { name: true } },
        },
      },
    },
  });

  const total = await prisma.order.count({
    where: where,
  });

  const formattedOrders = [];

  for (const order of orders) {
    const steps: OrderStep[] = [];

    if (order.pickup) {
      steps.push({
        step: "PICKUP",
        employeeName: order.pickup.driver.name,
        status: order.pickup.status,
        startedAt: order.pickup.startedAt,
        completedAt: order.pickup.completedAt,
      });
    }

    for (const processing of order.stationProcessings) {
      steps.push({
        step: processing.station,
        employeeName: processing.worker.name,
        status: processing.status,
        startedAt: processing.startedAt,
        completedAt: processing.completedAt,
      });
    }

    if (order.delivery) {
      steps.push({
        step: "DELIVERY",
        employeeName: order.delivery.driver.name,
        status: order.delivery.status,
        startedAt: order.delivery.startedAt,
        completedAt: order.delivery.completedAt,
      });
    }

    formattedOrders.push({
      id: order.id,
      invoiceNumber: order.invoiceNumber,
      status: order.status,
      confirmedAt: order.confirmedAt,
      createdAt: order.createdAt,
      customerName: order.customer.name,
      outlet: order.outlet,
      steps: steps,
    });
  }

  return {
    data: formattedOrders,
    meta: {
      page: query.page,
      take: query.take,
      total: total,
      totalPages: Math.ceil(total / query.take),
    },
  };
};
