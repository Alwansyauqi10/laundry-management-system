import { EmployeeStatus, Prisma, Role } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";
import { ApiError } from "../../utils/api-error";
import type {
  AssignEmployeeSchema,
  GetEmployeesQuerySchema,
} from "./assignment.validation";

const EMPLOYEE_ROLES: Role[] = ["OUTLET_ADMIN", "WORKER", "DRIVER"];

const checkEmployeeExists = async (userId: string) => {
  const employee = await prisma.user.findFirst({
    where: {
      id: userId,
      deletedAt: null,
      role: { in: EMPLOYEE_ROLES },
    },
  });

  if (!employee) {
    throw new ApiError("Employee not found", 404);
  }
};

const checkOutletExists = async (outletId: string) => {
  const outlet = await prisma.outlet.findFirst({
    where: {
      id: outletId,
      deletedAt: null,
    },
  });

  if (!outlet) {
    throw new ApiError("Outlet not found", 404);
  }
};

export const getEmployeesService = async (query: GetEmployeesQuerySchema) => {
  const where: Prisma.UserWhereInput = {
    deletedAt: null,
    role: { in: EMPLOYEE_ROLES },
  };

  if (query.role) {
    where.role = query.role;
  }

  if (query.outletId) {
    where.employeeAssignments = {
      some: { outletId: query.outletId, status: EmployeeStatus.ACTIVE },
    };
  }

  if (query.search !== "") {
    where.OR = [
      { name: { contains: query.search, mode: "insensitive" } },
      { email: { contains: query.search, mode: "insensitive" } },
    ];
  }

  const employees = await prisma.user.findMany({
    where: where,
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      employeeAssignments: {
        where: { status: EmployeeStatus.ACTIVE },
        select: {
          outlet: {
            select: { id: true, code: true, name: true },
          },
        },
      },
    },
    orderBy: { name: "asc" },
    skip: (query.page - 1) * query.take,
    take: query.take,
  });

  const total = await prisma.user.count({
    where: where,
  });

  const formattedEmployees = [];

  for (const employee of employees) {
    let outlet = null;

    if (employee.employeeAssignments.length > 0) {
      outlet = employee.employeeAssignments[0].outlet;
    }

    formattedEmployees.push({
      id: employee.id,
      name: employee.name,
      email: employee.email,
      role: employee.role,
      outlet: outlet,
    });
  }

  return {
    data: formattedEmployees,
    meta: {
      page: query.page,
      take: query.take,
      total: total,
      totalPages: Math.ceil(total / query.take),
    },
  };
};

export const assignEmployeeService = async (data: AssignEmployeeSchema) => {
  await checkEmployeeExists(data.userId);
  await checkOutletExists(data.outletId);

  const currentAssignment = await prisma.employeeAssignment.findFirst({
    where: {
      userId: data.userId,
      outletId: data.outletId,
      status: EmployeeStatus.ACTIVE,
    },
  });

  if (currentAssignment) {
    throw new ApiError("Employee is already assigned to this outlet", 409);
  }

  await prisma.$transaction([
    prisma.employeeAssignment.updateMany({
      where: { userId: data.userId, status: EmployeeStatus.ACTIVE },
      data: { status: EmployeeStatus.INACTIVE },
    }),
    prisma.employeeAssignment.create({
      data: { userId: data.userId, outletId: data.outletId },
    }),
  ]);

  return { message: "Employee assigned successfully" };
};

export const unassignEmployeeService = async (userId: string) => {
  const result = await prisma.employeeAssignment.updateMany({
    where: { userId: userId, status: EmployeeStatus.ACTIVE },
    data: { status: EmployeeStatus.INACTIVE },
  });

  if (result.count === 0) {
    throw new ApiError("Employee is not assigned to any outlet", 404);
  }

  return { message: "Employee removed from outlet successfully" };
};
