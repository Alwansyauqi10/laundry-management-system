import { useQuery } from "@tanstack/react-query";

import { getWorkerDashboard } from "@/services/dashboard.service";

export const workerDashboardKey = ["dashboard", "worker"] as const;

export function useWorkerDashboard() {
  return useQuery({
    queryKey: workerDashboardKey,
    queryFn: getWorkerDashboard,
    staleTime: 30 * 1000,
    refetchOnWindowFocus: true,
  });
}