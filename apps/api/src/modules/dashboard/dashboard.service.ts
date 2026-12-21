import {
  DriverJobStatus,
  ProcessingStatus,
} from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

// Mengambil rentang hari ini berdasarkan zona waktu Asia/Jakarta.
// PostgreSQL menyimpan DateTime dalam UTC, sehingga batas WIB
// dikonversi menjadi timestamp UTC sebelum query.
const getJakartaDayRange = () => {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  const start = new Date(`${today}T00:00:00+07:00`);
  const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);

  return {
    today,
    start,
    end,
  };
};

// ==========================================
// WORKER DASHBOARD
// ==========================================

export const getWorkerDashboardService = async (userId: string) => {
  const { today, start, end } = getJakartaDayRange();

  // Mengambil tugas yang masih berjalan atau selesai hari ini.
  const processingTasks = await prisma.stationProcessing.findMany({
    where: {
      workerId: userId,
      OR: [
        {
          status: {
            in: [
              ProcessingStatus.IN_PROGRESS,
              ProcessingStatus.WAITING_BYPASS,
            ],
          },
        },
        {
          status: ProcessingStatus.COMPLETED,
          completedAt: {
            gte: start,
            lt: end,
          },
        },
      ],
    },
    select: {
      id: true,
      station: true,
      status: true,
      startedAt: true,
      completedAt: true,
      order: {
        select: {
          invoiceNumber: true,
          status: true,
          customer: {
            select: {
              name: true,
            },
          },
          outlet: {
            select: {
              name: true,
            },
          },
        },
      },
    },
    orderBy: {
      startedAt: "desc",
    },
  });

  const totalTasks = processingTasks.length;

  const inProgress = processingTasks.filter(
    (task) => task.status === ProcessingStatus.IN_PROGRESS,
  ).length;

  const waitingApproval = processingTasks.filter(
    (task) => task.status === ProcessingStatus.WAITING_BYPASS,
  ).length;

  const completedToday = processingTasks.filter(
    (task) => task.status === ProcessingStatus.COMPLETED,
  ).length;

  const completionPercentage =
    totalTasks > 0
      ? Math.round((completedToday / totalTasks) * 100)
      : 0;

  return {
    date: today,

    summary: {
      totalTasks,
      inProgress,
      waitingApproval,
      completedToday,
      completionPercentage,
    },

    tasks: processingTasks.map((task) => ({
      id: task.id,
      invoiceNumber: task.order.invoiceNumber,
      station: task.station,
      status: task.status,
      startedAt: task.startedAt,
      completedAt: task.completedAt,

      customer: {
        name: task.order.customer.name,
      },

      outlet: {
        name: task.order.outlet.name,
      },

      orderStatus: task.order.status,
    })),
  };
};

// ==========================================
// DRIVER DASHBOARD
// ==========================================

export const getDriverDashboardService = async (userId: string) => {
  const { today, start, end } = getJakartaDayRange();

  // Mengambil pickup yang masih berjalan atau selesai hari ini.
  const pickupTasks = await prisma.pickup.findMany({
    where: {
      driverId: userId,
      OR: [
        {
          status: DriverJobStatus.IN_PROGRESS,
        },
        {
          status: DriverJobStatus.COMPLETED,
          completedAt: {
            gte: start,
            lt: end,
          },
        },
      ],
    },
    select: {
      id: true,
      status: true,
      startedAt: true,
      completedAt: true,
      order: {
        select: {
          invoiceNumber: true,
          pickupScheduleAt: true,
          status: true,
          customer: {
            select: {
              name: true,
            },
          },
          address: {
            select: {
              recipient: true,
              phone: true,
              address: true,
              district: true,
              city: true,
              province: true,
              postalCode: true,
            },
          },
          outlet: {
            select: {
              name: true,
            },
          },
        },
      },
    },
    orderBy: {
      startedAt: "desc",
    },
  });

  // Mengambil delivery yang masih berjalan atau selesai hari ini.
  const deliveryTasks = await prisma.delivery.findMany({
    where: {
      driverId: userId,
      OR: [
        {
          status: DriverJobStatus.IN_PROGRESS,
        },
        {
          status: DriverJobStatus.COMPLETED,
          completedAt: {
            gte: start,
            lt: end,
          },
        },
      ],
    },
    select: {
      id: true,
      status: true,
      startedAt: true,
      completedAt: true,
      order: {
        select: {
          invoiceNumber: true,
          status: true,
          customer: {
            select: {
              name: true,
            },
          },
          address: {
            select: {
              recipient: true,
              phone: true,
              address: true,
              district: true,
              city: true,
              province: true,
              postalCode: true,
            },
          },
          outlet: {
            select: {
              name: true,
            },
          },
        },
      },
    },
    orderBy: {
      startedAt: "desc",
    },
  });

  // Format pickup agar konsisten dengan delivery.
  const formattedPickups = pickupTasks.map((task) => ({
    id: task.id,
    type: "PICKUP" as const,
    status: task.status,
    startedAt: task.startedAt,
    completedAt: task.completedAt,

    scheduledAt: task.order.pickupScheduleAt,

    order: {
      invoiceNumber: task.order.invoiceNumber,
      status: task.order.status,
      customerName: task.order.customer.name,
      outletName: task.order.outlet.name,
    },

    destination: {
      recipient: task.order.address.recipient,
      phone: task.order.address.phone,
      address: task.order.address.address,
      district: task.order.address.district,
      city: task.order.address.city,
      province: task.order.address.province,
      postalCode: task.order.address.postalCode,
    },
  }));

  // Delivery tidak memiliki jadwal khusus pada model saat ini.
  const formattedDeliveries = deliveryTasks.map((task) => ({
    id: task.id,
    type: "DELIVERY" as const,
    status: task.status,
    startedAt: task.startedAt,
    completedAt: task.completedAt,

    scheduledAt: null,

    order: {
      invoiceNumber: task.order.invoiceNumber,
      status: task.order.status,
      customerName: task.order.customer.name,
      outletName: task.order.outlet.name,
    },

    destination: {
      recipient: task.order.address.recipient,
      phone: task.order.address.phone,
      address: task.order.address.address,
      district: task.order.address.district,
      city: task.order.address.city,
      province: task.order.address.province,
      postalCode: task.order.address.postalCode,
    },
  }));

  // Gabungkan Pickup dan Delivery, lalu urutkan berdasarkan waktu mulai.
  const tasks = [...formattedPickups, ...formattedDeliveries].sort(
    (a, b) => b.startedAt.getTime() - a.startedAt.getTime(),
  );

  const totalPickupTasks = pickupTasks.length;
  const totalDeliveryTasks = deliveryTasks.length;
  const totalTasks = tasks.length;

  const inProgress = tasks.filter(
    (task) => task.status === DriverJobStatus.IN_PROGRESS,
  ).length;

  const completedToday = tasks.filter(
    (task) => task.status === DriverJobStatus.COMPLETED,
  ).length;

  const completionPercentage =
    totalTasks > 0
      ? Math.round((completedToday / totalTasks) * 100)
      : 0;

  return {
    date: today,

    summary: {
      totalTasks,
      totalPickupTasks,
      totalDeliveryTasks,
      inProgress,
      completedToday,
      completionPercentage,
    },

    tasks,
  };
};