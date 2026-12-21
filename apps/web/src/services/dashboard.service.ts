import axiosInstance from "@/lib/axios";

import type {
  DriverDashboardData,
  WorkerDashboardData,
} from "@/features/dashboard/dashboard.types";

type DashboardApiResponse<T> = {
  message: string;
  data: T;
};

export const getWorkerDashboard =
  async (): Promise<WorkerDashboardData> => {
    const response = await axiosInstance.get<
      DashboardApiResponse<WorkerDashboardData>
    >("/dashboard/worker");

    return response.data.data;
  };

export const getDriverDashboard =
  async (): Promise<DriverDashboardData> => {
    const response = await axiosInstance.get<
      DashboardApiResponse<DriverDashboardData>
    >("/dashboard/driver");

    return response.data.data;
  };