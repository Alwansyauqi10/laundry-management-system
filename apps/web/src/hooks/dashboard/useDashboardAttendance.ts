import { useQuery } from "@tanstack/react-query";

import { getMyAttendance } from "@/services/attendance.service";

import {
  getLocalDate,
  getMonthValue,
} from "@/features/attendance/attendance.utils";

export function useDashboardAttendance() {
  const today = getLocalDate();

  return useQuery({
    queryKey: ["dashboard", "attendance", today],

    queryFn: async () => {
      const response = await getMyAttendance({
        page: 1,
        take: 31,
        month: getMonthValue(today),
        status: "ALL",
      });

      return (
        response.data.find(
          (item) => item.date.slice(0, 10) === today,
        ) ?? null
      );
    },

    staleTime: 30 * 1000,
    refetchOnWindowFocus: true,
  });
}