import axiosInstance from "@/lib/axios";

import type { OutletOption } from "@/features/attendance-report/attendance-report.types";

interface OutletListResponse {
  message: string;
  data: OutletOption[];
  meta: {
    page: number;
    take: number;
    total: number;
    totalPages: number;
  };
}

export const getAllOutlets = async (): Promise<OutletOption[]> => {
  const take = 100;

  const firstResponse = await axiosInstance.get<OutletListResponse>(
    "/outlets",
    {
      params: {
        page: 1,
        take,
        search: "",
        sortBy: "name",
        sortOrder: "asc",
      },
    },
  );

  const firstResult = firstResponse.data;
  const outlets = [...firstResult.data];

  if (firstResult.meta.totalPages <= 1) {
    return outlets;
  }

  const remainingPages = await Promise.all(
    Array.from(
      { length: firstResult.meta.totalPages - 1 },
      (_, index) =>
        axiosInstance.get<OutletListResponse>("/outlets", {
          params: {
            page: index + 2,
            take,
            search: "",
            sortBy: "name",
            sortOrder: "asc",
          },
        }),
    ),
  );

  for (const response of remainingPages) {
    outlets.push(...response.data.data);
  }

  return outlets;
};