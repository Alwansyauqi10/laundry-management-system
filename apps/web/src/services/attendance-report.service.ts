import axiosInstance from "@/lib/axios";

import type {
  AttendanceReportQuery,
  AttendanceReportResponse,
} from "@/features/attendance-report/attendance-report.types";

export const getAttendanceReport = async (
  query: AttendanceReportQuery,
): Promise<AttendanceReportResponse> => {
  const response = await axiosInstance.get<AttendanceReportResponse>(
    "/attendance-reports",
    {
      params: query,
    },
  );

  return response.data;
};

export const downloadAttendanceReport = async (
  query: AttendanceReportQuery,
): Promise<Blob> => {
  const response = await axiosInstance.get<Blob>(
    "/attendance-reports/export",
    {
      params: query,
      responseType: "blob",
    },
  );

  return response.data;
};