import { EmployeeStatus, Prisma } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";
import { ApiError } from "../../utils/api-error";
import type { GetAttendanceQuerySchema } from "./attendance.validation";

// Mengambil tanggal berdasarkan zona waktu Indonesia.
const getIndonesiaDate = () => {
  const dateString = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  return new Date(`${dateString}T00:00:00.000Z`);
};

// Memastikan user memiliki tepat satu assignment aktif.
const getActiveAssignment = async (userId: string) => {
  const assignments = await prisma.employeeAssignment.findMany({
    where: {
      userId,
      status: EmployeeStatus.ACTIVE,
    },
    select: {
      id: true,
    },
  });

  if (assignments.length === 0) {
    throw new ApiError("No active employee assignment found", 403);
  }

  if (assignments.length > 1) {
    throw new ApiError(
      "Multiple active employee assignments found. Please contact admin.",
      409,
    );
  }

  return assignments[0];
};

// Clock In
export const clockInService = async (userId: string) => {
  const assignment = await getActiveAssignment(userId);
  const date = getIndonesiaDate();

  const existingAttendance = await prisma.attendance.findUnique({
    where: {
      employeeAssignmentId_date: {
        employeeAssignmentId: assignment.id,
        date,
      },
    },
  });

  if (existingAttendance) {
    throw new ApiError("You have already clocked in today", 409);
  }

  const attendance = await prisma.attendance.create({
    data: {
      employeeAssignmentId: assignment.id,
      date,
      clockInAt: new Date(),
    },
  });

  return attendance;
};

// Clock Out
export const clockOutService = async (userId: string) => {
  const assignment = await getActiveAssignment(userId);
  const date = getIndonesiaDate();

  const attendance = await prisma.attendance.findUnique({
    where: {
      employeeAssignmentId_date: {
        employeeAssignmentId: assignment.id,
        date,
      },
    },
  });

  if (!attendance) {
    throw new ApiError("You have not clocked in today", 404);
  }

  if (attendance.clockOutAt) {
    throw new ApiError("You have already clocked out today", 409);
  }

  const updatedAttendance = await prisma.attendance.update({
    where: {
      id: attendance.id,
    },
    data: {
      clockOutAt: new Date(),
    },
  });

  return updatedAttendance;
};

// Attendance History milik user yang sedang login
export const getMyAttendanceService = async (
  userId: string,
  query: GetAttendanceQuerySchema,
) => {
  const where: Prisma.AttendanceWhereInput = {
    employeeAssignment: {
      userId,
    },
  };

  // Filter berdasarkan bulan
  if (query.month) {
    const [year, month] = query.month.split("-").map(Number);

    const startDate = new Date(
      Date.UTC(year, month - 1, 1),
    );

    const endDate = new Date(
      Date.UTC(year, month, 1),
    );

    where.date = {
      gte: startDate,
      lt: endDate,
    };
  }

  // Filter berdasarkan status attendance
  if (query.status === "COMPLETED") {
    where.clockOutAt = {
      not: null,
    };
  }

  if (query.status === "INCOMPLETE") {
    where.clockOutAt = null;
  }

  // Search berdasarkan nama outlet atau tanggal
  if (query.search) {
    const search = query.search.trim();

    const searchConditions: Prisma.AttendanceWhereInput[] = [
      {
        employeeAssignment: {
          outlet: {
            name: {
              contains: search,
              mode: "insensitive",
            },
          },
        },
      },
    ];

    // Jika search berupa tanggal YYYY-MM-DD
    const dateMatch = search.match(
      /^(\d{4})-(\d{2})-(\d{2})$/,
    );

    if (dateMatch) {
      const [, year, month, day] = dateMatch;

      const searchDate = new Date(
        Date.UTC(
          Number(year),
          Number(month) - 1,
          Number(day),
        ),
      );

      if (
        searchDate.getUTCFullYear() === Number(year) &&
        searchDate.getUTCMonth() === Number(month) - 1 &&
        searchDate.getUTCDate() === Number(day)
      ) {
        searchConditions.push({
          date: searchDate,
        });
      }
    }

    where.OR = searchConditions;
  }

  // Pagination dan query database
  const [attendances, total] = await prisma.$transaction([
    prisma.attendance.findMany({
      where,
      include: {
        employeeAssignment: {
          select: {
            outlet: {
              select: {
                name: true,
              },
            },
          },
        },
      },
      orderBy: {
        date: "desc",
      },
      skip: (query.page - 1) * query.take,
      take: query.take,
    }),

    prisma.attendance.count({
      where,
    }),
  ]);

  return {
    data: attendances.map((attendance) => ({
      id: attendance.id,
      date: attendance.date,
      clockInAt: attendance.clockInAt,
      clockOutAt: attendance.clockOutAt,
      outletName: attendance.employeeAssignment.outlet.name,
    })),

    meta: {
      page: query.page,
      take: query.take,
      total,
      totalPages: Math.ceil(total / query.take),
    },
  };
};