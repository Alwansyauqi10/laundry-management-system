import axiosInstance from "@/lib/axios";

import type {
  AttendanceQuery,
  AttendanceRecord,
  AttendanceResponse,
} from "@/features/attendance/attendance.types";

export const clockIn = async (): Promise<void> => {
  await axiosInstance.post("/attendance/clock-in");
};

export const clockOut = async (): Promise<void> => {
  await axiosInstance.patch("/attendance/clock-out");
};

export const getMyAttendance = async (
  query: AttendanceQuery,
): Promise<AttendanceResponse> => {
  const response = await axiosInstance.get("/attendance/me", {
    params: query,
  });

  return response.data;
};

// Optional helper if another page needs the attendance record type.
export type { AttendanceRecord };