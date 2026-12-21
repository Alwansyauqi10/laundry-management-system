export type WorkerStation = "WASHING" | "IRONING" | "PACKING";

export type WorkerProcessingStatus =
  | "IN_PROGRESS"
  | "WAITING_BYPASS"
  | "COMPLETED";

export type DriverJobStatus = "IN_PROGRESS" | "COMPLETED";

export type WorkerDashboardTask = {
  id: string;
  invoiceNumber: string;
  station: WorkerStation;
  status: WorkerProcessingStatus;
  startedAt: string;
  completedAt: string | null;
  customer: {
    name: string;
  };
  outlet: {
    name: string;
  };
  orderStatus: string;
};

export type WorkerDashboardData = {
  date: string;
  summary: {
    totalTasks: number;
    inProgress: number;
    waitingApproval: number;
    completedToday: number;
    completionPercentage: number;
  };
  tasks: WorkerDashboardTask[];
};

export type DriverTaskType = "PICKUP" | "DELIVERY";

export type DriverDashboardTask = {
  id: string;
  type: DriverTaskType;
  status: DriverJobStatus;
  startedAt: string;
  completedAt: string | null;
  scheduledAt: string | null;
  order: {
    invoiceNumber: string;
    status: string;
    customerName: string;
    outletName: string;
  };
  destination: {
    recipient: string;
    phone: string;
    address: string;
    district: string;
    city: string;
    province: string;
    postalCode: string;
  };
};

export type DriverDashboardData = {
  date: string;
  summary: {
    totalTasks: number;
    totalPickupTasks: number;
    totalDeliveryTasks: number;
    inProgress: number;
    completedToday: number;
    completionPercentage: number;
  };
  tasks: DriverDashboardTask[];
};

// Format data untuk komponen daftar tugas bersama.
export type DashboardTaskListItem = {
  id: string;
  category: string;
  invoiceNumber: string;
  status: string;
  customerName: string;
  description: string;
  startedAt: string;
  completedAt: string | null;
  scheduledAt?: string | null;
};