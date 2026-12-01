import argon2 from "argon2";
import { Prisma, Role } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";
import { ApiError } from "../../utils/api-error";
import type {
  CreateEmployeeSchema,
  GetUsersQuerySchema,
  UpdateEmployeeSchema,
} from "./user.validation";

const EMPLOYEE_ROLES: Role[] = ["OUTLET_ADMIN", "WORKER", "DRIVER"];

const userSelect = {
  id: true,
  name: true,
  email: true,
  phone: true,
  role: true,
  isVerified: true,
  createdAt: true,
};

const getEmployee = async (id: string) => {
  const employee = await prisma.user.findFirst({
    where: {
      id: id,
      deletedAt: null,
      role: { in: EMPLOYEE_ROLES },
    },
  });

  if (!employee) {
    throw new ApiError("Employee not found", 404);
  }

  return employee;
};

const checkEmailAvailable = async (email: string, currentUserId: string) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: email },
  });

  if (existingUser && existingUser.id !== currentUserId) {
    throw new ApiError("Email is already registered", 409);
  }
};

export const getUsersService = async (query: GetUsersQuerySchema) => {
  const where: Prisma.UserWhereInput = {
    deletedAt: null,
  };

  if (query.role) {
    where.role = query.role;
  }

  if (query.search !== "") {
    where.OR = [
      { name: { contains: query.search, mode: "insensitive" } },
      { email: { contains: query.search, mode: "insensitive" } },
    ];
  }

  const orderBy: Prisma.UserOrderByWithRelationInput = {};
  orderBy[query.sortBy] = query.sortOrder;

  const users = await prisma.user.findMany({
    where: where,
    select: userSelect,
    orderBy: orderBy,
    skip: (query.page - 1) * query.take,
    take: query.take,
  });

  const total = await prisma.user.count({
    where: where,
  });

  return {
    data: users,
    meta: {
      page: query.page,
      take: query.take,
      total: total,
      totalPages: Math.ceil(total / query.take),
    },
  };
};

export const getUserByIdService = async (id: string) => {
  const user = await prisma.user.findFirst({
    where: {
      id: id,
      deletedAt: null,
    },
    select: userSelect,
  });

  if (!user) {
    throw new ApiError("User not found", 404);
  }

  return user;
};

export const createEmployeeService = async (data: CreateEmployeeSchema) => {
  await checkEmailAvailable(data.email, "");

  const hashedPassword = await argon2.hash(data.password);

  const employee = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: hashedPassword,
      role: data.role,
      isVerified: true,
    },
    select: userSelect,
  });

  return employee;
};

export const updateEmployeeService = async (
  id: string,
  data: UpdateEmployeeSchema,
) => {
  await getEmployee(id);

  if (data.email) {
    await checkEmailAvailable(data.email, id);
  }

  let hashedPassword = undefined;

  if (data.password) {
    hashedPassword = await argon2.hash(data.password);
  }

  const updatedEmployee = await prisma.user.update({
    where: { id: id },
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: data.role,
      password: hashedPassword,
    },
    select: userSelect,
  });

  return updatedEmployee;
};

export const deleteEmployeeService = async (id: string) => {
  await getEmployee(id);

  await prisma.user.update({
    where: { id: id },
    data: {
      deletedAt: new Date(),
    },
  });

  return { message: "Employee deleted successfully" };
};