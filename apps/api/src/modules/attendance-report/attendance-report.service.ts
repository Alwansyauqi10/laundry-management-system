import {
  EmployeeStatus,
  Prisma,
  Role,
} from "../../generated/prisma/client";

import { prisma } from "../../lib/prisma";
import ExcelJS from "exceljs";
import type { GetAttendanceReportQuery } from "./attendance-report.validation";

// Mengambil tanggal berdasarkan zona waktu Indonesia.
const getIndonesiaDateString = () => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
};

export const getAttendanceReportService = async (
  query: GetAttendanceReportQuery,
) => {
  const dateString = query.date ?? getIndonesiaDateString();

  const [year, month, day] = dateString.split("-").map(Number);

  const date = new Date(
    Date.UTC(year, month - 1, day),
  );

  const nextDate = new Date(
    Date.UTC(year, month - 1, day + 1),
  );

  // Menentukan role karyawan yang akan ditampilkan.
  const allowedRoles: Role[] =
    query.role === "ALL"
      ? [Role.WORKER, Role.DRIVER]
      : query.role === "WORKER"
        ? [Role.WORKER]
        : [Role.DRIVER];

  // Kondisi utama employee assignment.
  const baseConditions: Prisma.EmployeeAssignmentWhereInput[] = [
    {
      user: {
        is: {
          deletedAt: null,
          role: {
            in: allowedRoles,
          },
        },
      },
    },
    {
      outlet: {
        is: {
          deletedAt: null,
        },
      },
    },
    {
      hiredAt: {
        lt: nextDate,
      },
    },
  ];

  if (query.outletId) {
    baseConditions.push({
      outletId: query.outletId,
    });
  }

  const baseWhere: Prisma.EmployeeAssignmentWhereInput = {
    status: EmployeeStatus.ACTIVE,
    AND: baseConditions,
  };

  // Ringkasan attendance berdasarkan tanggal.
  const [
    totalEmployees,
    completed,
    incomplete,
  ] = await Promise.all([
    prisma.employeeAssignment.count({
      where: baseWhere,
    }),

    prisma.employeeAssignment.count({
      where: {
        ...baseWhere,
        attendances: {
          some: {
            date,
            clockOutAt: {
              not: null,
            },
          },
        },
      },
    }),

    prisma.employeeAssignment.count({
      where: {
        ...baseWhere,
        attendances: {
          some: {
            date,
            clockOutAt: null,
          },
        },
      },
    }),
  ]);

  const checkedIn = completed + incomplete;

  const notCheckedIn = Math.max(
    0,
    totalEmployees - checkedIn,
  );

  // Filter untuk tabel.
  const tableConditions = [...baseConditions];

  if (query.search) {
    const search = query.search;

    tableConditions.push({
      OR: [
        {
          user: {
            is: {
              name: {
                contains: search,
                mode: "insensitive",
              },
            },
          },
        },
        {
          user: {
            is: {
              email: {
                contains: search,
                mode: "insensitive",
              },
            },
          },
        },
        {
          outlet: {
            is: {
              name: {
                contains: search,
                mode: "insensitive",
              },
            },
          },
        },
      ],
    });
  }

  // Filter status attendance.
  if (query.status === "COMPLETED") {
    tableConditions.push({
      attendances: {
        some: {
          date,
          clockOutAt: {
            not: null,
          },
        },
      },
    });
  }

  if (query.status === "INCOMPLETE") {
    tableConditions.push({
      attendances: {
        some: {
          date,
          clockOutAt: null,
        },
      },
    });
  }

  if (query.status === "NOT_CHECKED_IN") {
    tableConditions.push({
      attendances: {
        none: {
          date,
        },
      },
    });
  }

  const tableWhere: Prisma.EmployeeAssignmentWhereInput = {
    status: EmployeeStatus.ACTIVE,
    AND: tableConditions,
  };

  // Mengambil data tabel dengan server-side pagination.
  const [assignments, total] = await Promise.all([
    prisma.employeeAssignment.findMany({
      where: tableWhere,

      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },

        outlet: {
          select: {
            id: true,
            name: true,
          },
        },

        attendances: {
          where: {
            date,
          },
          select: {
            id: true,
            clockInAt: true,
            clockOutAt: true,
          },
        },
      },

      orderBy: [
        {
          user: {
            name: "asc",
          },
        },
      ],

      skip: (query.page - 1) * query.take,
      take: query.take,
    }),

    prisma.employeeAssignment.count({
      where: tableWhere,
    }),
  ]);

  const data = assignments.map((assignment) => {
    const attendance = assignment.attendances[0] ?? null;

    let status:
      | "COMPLETED"
      | "INCOMPLETE"
      | "NOT_CHECKED_IN";

    if (!attendance) {
      status = "NOT_CHECKED_IN";
    } else if (attendance.clockOutAt) {
      status = "COMPLETED";
    } else {
      status = "INCOMPLETE";
    }

    const workingMinutes =
      attendance?.clockOutAt
        ? Math.max(
            0,
            Math.floor(
              (
                new Date(attendance.clockOutAt).getTime() -
                new Date(attendance.clockInAt).getTime()
              ) / 60000,
            ),
          )
        : null;

    return {
      id: assignment.id,

      userId: assignment.user.id,
      employeeName: assignment.user.name,
      employeeEmail: assignment.user.email,
      role: assignment.user.role,

      outletId: assignment.outlet.id,
      outletName: assignment.outlet.name,

      attendanceId: attendance?.id ?? null,
      clockInAt: attendance?.clockInAt ?? null,
      clockOutAt: attendance?.clockOutAt ?? null,

      workingMinutes,

      status,
    };
  });

  return {
    date: dateString,

    summary: {
      totalEmployees,
      checkedIn,
      completed,
      incomplete,
      notCheckedIn,
    },

    data,

    meta: {
      page: query.page,
      take: query.take,
      total,
      totalPages: Math.max(
        1,
        Math.ceil(total / query.take),
      ),
    },
  };
};


export const exportAttendanceReportService = async (
  query: GetAttendanceReportQuery,
) => {
  const dateString = query.date ?? getIndonesiaDateString();

  const [year, month, day] = dateString.split("-").map(Number);

  const date = new Date(Date.UTC(year, month - 1, day));
  const nextDate = new Date(Date.UTC(year, month - 1, day + 1));

  const allowedRoles: Role[] =
    query.role === "ALL"
      ? [Role.WORKER, Role.DRIVER]
      : query.role === "WORKER"
        ? [Role.WORKER]
        : [Role.DRIVER];

  const baseConditions: Prisma.EmployeeAssignmentWhereInput[] = [
    {
      user: {
        is: {
          deletedAt: null,
          role: { in: allowedRoles },
        },
      },
    },
    {
      outlet: {
        is: {
          deletedAt: null,
        },
      },
    },
    {
      hiredAt: {
        lt: nextDate,
      },
    },
  ];

  if (query.outletId) {
    baseConditions.push({
      outletId: query.outletId,
    });
  }

  const baseWhere: Prisma.EmployeeAssignmentWhereInput = {
    status: EmployeeStatus.ACTIVE,
    AND: baseConditions,
  };

  // Summary: mengikuti filter tanggal, outlet, dan role.
  const [totalEmployees, completed, incomplete] = await Promise.all([
    prisma.employeeAssignment.count({
      where: baseWhere,
    }),
    prisma.employeeAssignment.count({
      where: {
        ...baseWhere,
        attendances: {
          some: {
            date,
            clockOutAt: { not: null },
          },
        },
      },
    }),
    prisma.employeeAssignment.count({
      where: {
        ...baseWhere,
        attendances: {
          some: {
            date,
            clockOutAt: null,
          },
        },
      },
    }),
  ]);

  const checkedIn = completed + incomplete;
  const notCheckedIn = Math.max(0, totalEmployees - checkedIn);

  // Detail: menerapkan search dan status.
  const tableConditions = [...baseConditions];

  if (query.search) {
    tableConditions.push({
      OR: [
        {
          user: {
            is: {
              name: {
                contains: query.search,
                mode: "insensitive",
              },
            },
          },
        },
        {
          user: {
            is: {
              email: {
                contains: query.search,
                mode: "insensitive",
              },
            },
          },
        },
        {
          outlet: {
            is: {
              name: {
                contains: query.search,
                mode: "insensitive",
              },
            },
          },
        },
      ],
    });
  }

  if (query.status === "COMPLETED") {
    tableConditions.push({
      attendances: {
        some: {
          date,
          clockOutAt: { not: null },
        },
      },
    });
  }

  if (query.status === "INCOMPLETE") {
    tableConditions.push({
      attendances: {
        some: {
          date,
          clockOutAt: null,
        },
      },
    });
  }

  if (query.status === "NOT_CHECKED_IN") {
    tableConditions.push({
      attendances: {
        none: { date },
      },
    });
  }

  const assignments = await prisma.employeeAssignment.findMany({
    where: {
      status: EmployeeStatus.ACTIVE,
      AND: tableConditions,
    },
    include: {
      user: {
        select: {
          name: true,
          email: true,
          role: true,
        },
      },
      outlet: {
        select: {
          name: true,
        },
      },
      attendances: {
        where: { date },
        select: {
          clockInAt: true,
          clockOutAt: true,
        },
      },
    },
    orderBy: {
      user: {
        name: "asc",
      },
    },
  });

  // Format jam menggunakan zona waktu Jakarta.
  const formatJakartaTime = (value: Date | null) => {
    if (!value) return "-";

    return new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(value);
  };

  const formatWorkingHours = (minutes: number | null) => {
    if (minutes === null) return "-";

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes}m`;
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "Completed";
      case "INCOMPLETE":
        return "Incomplete";
      default:
        return "Not Checked In";
    }
  };

  const detailRows = assignments.map((assignment) => {
    const attendance = assignment.attendances[0] ?? null;

    const status = !attendance
      ? "NOT_CHECKED_IN"
      : attendance.clockOutAt
        ? "COMPLETED"
        : "INCOMPLETE";

    const workingMinutes =
      attendance?.clockOutAt
        ? Math.max(
            0,
            Math.floor(
              (attendance.clockOutAt.getTime() -
                attendance.clockInAt.getTime()) /
                60000,
            ),
          )
        : null;

    return {
      employeeName: assignment.user.name,
      employeeEmail: assignment.user.email,
      role: assignment.user.role,
      outletName: assignment.outlet.name,
      clockIn: formatJakartaTime(attendance?.clockInAt ?? null),
      clockOut: formatJakartaTime(attendance?.clockOutAt ?? null),
      workingHours: formatWorkingHours(workingMinutes),
      status: getStatusLabel(status),
    };
  });

  // Create workbook.
  const workbook = new ExcelJS.Workbook();

  workbook.creator = "Laudrix";
  workbook.created = new Date();
  workbook.modified = new Date();

  // Sheet 1: Summary.
  const summarySheet = workbook.addWorksheet("Summary");

  summarySheet.columns = [
    { key: "label", width: 30 },
    { key: "value", width: 30 },
  ];

  summarySheet.mergeCells("A1:B1");
  summarySheet.getCell("A1").value = "ATTENDANCE REPORT";
  summarySheet.getCell("A1").font = {
    bold: true,
    size: 16,
    color: { argb: "FFFFFFFF" },
  };
  summarySheet.getCell("A1").fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF102B55" },
  };
  summarySheet.getRow(1).height = 32;

  const outlet = query.outletId
    ? await prisma.outlet.findFirst({
        where: {
          id: query.outletId,
          deletedAt: null,
        },
        select: { name: true },
      })
    : null;

  summarySheet.addRow(["Report Date", dateString]);
  summarySheet.addRow(["Outlet", outlet?.name ?? "All Outlets"]);
  summarySheet.addRow(["Role", query.role ?? "ALL"]);
  summarySheet.addRow(["Status Filter", query.status ?? "ALL"]);
  summarySheet.addRow(["Search", query.search || "All Employees"]);
  summarySheet.addRow([]);

  const summaryHeader = summarySheet.addRow(["Metric", "Total"]);

  summaryHeader.font = {
    bold: true,
    color: { argb: "FFFFFFFF" },
  };
  summaryHeader.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF1557C0" },
  };

  summarySheet.addRow(["Total Employees", totalEmployees]);
  summarySheet.addRow(["Checked In", checkedIn]);
  summarySheet.addRow(["Completed", completed]);
  summarySheet.addRow(["Incomplete", incomplete]);
  summarySheet.addRow(["Not Checked In", notCheckedIn]);

  summarySheet.addRow([]);
  summarySheet.addRow([
    "Note",
    "Summary follows date, outlet, and role filters. Detail rows also follow search and status filters.",
  ]);

  summarySheet.getColumn(1).font = { bold: true };
  summarySheet.getCell("B14").alignment = {
    wrapText: true,
    vertical: "top",
  };
  summarySheet.getRow(14).height = 36;

  // Sheet 2: Attendance Details.
  const detailSheet = workbook.addWorksheet("Attendance Details");

  detailSheet.columns = [
    { header: "Employee Name", key: "employeeName", width: 26 },
    { header: "Email", key: "employeeEmail", width: 32 },
    { header: "Role", key: "role", width: 16 },
    { header: "Outlet", key: "outletName", width: 24 },
    { header: "Check In", key: "clockIn", width: 16 },
    { header: "Check Out", key: "clockOut", width: 16 },
    { header: "Working Hours", key: "workingHours", width: 18 },
    { header: "Status", key: "status", width: 22 },
  ];

  detailSheet.views = [
    {
      state: "frozen",
      ySplit: 1,
    },
  ];

  detailSheet.autoFilter = {
    from: "A1",
    to: "H1",
  };

  const detailHeader = detailSheet.getRow(1);

  detailHeader.height = 28;
  detailHeader.font = {
    bold: true,
    color: { argb: "FFFFFFFF" },
  };
  detailHeader.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF102B55" },
  };
  detailHeader.alignment = {
    vertical: "middle",
    horizontal: "left",
  };

  detailRows.forEach((record) => {
    const row = detailSheet.addRow(record);

    const statusCell = row.getCell(8);

    if (record.status === "Completed") {
      statusCell.font = {
        bold: true,
        color: { argb: "FF15803D" },
      };
    } else if (record.status === "Incomplete") {
      statusCell.font = {
        bold: true,
        color: { argb: "FFD97706" },
      };
    } else {
      statusCell.font = {
        bold: true,
        color: { argb: "FFDC2626" },
      };
    }

    row.alignment = {
      vertical: "middle",
    };
  });

  detailSheet.pageSetup = {
    orientation: "landscape",
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 0,
  };

  const buffer = await workbook.xlsx.writeBuffer();

  return {
    buffer: Buffer.from(buffer),
    filename: `Attendance_Report_${dateString}.xlsx`,
  };
};
