import { useQuery } from "@tanstack/react-query";

import { getDriverDashboard } from "@/services/dashboard.service";

export const driverDashboardKey = ["dashboard", "driver"] as const;

export function useDriverDashboard() {
  return useQuery({
    queryKey: driverDashboardKey,
    queryFn: getDriverDashboard,
    staleTime: 30 * 1000,
    refetchOnWindowFocus: true,
  });
}