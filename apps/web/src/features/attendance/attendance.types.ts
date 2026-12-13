export type AttendanceRecord = {
  id: string;
  date: string;
  clockInAt: string;
  clockOutAt: string | null;
  outletName: string;
};

export type AttendanceStatus = "ALL" | "COMPLETED" | "INCOMPLETE";

export type AttendanceQuery = {
  page: number;
  take: number;
  search?: string;
  month?: string;
  status?: AttendanceStatus;
};

export type AttendanceMeta = {
  page: number;
  take: number;
  total: number;
  totalPages: number;
};

export type AttendanceResponse = {
  data: AttendanceRecord[];
  meta: AttendanceMeta;
};

export type AttendanceConfirmation = "check-in" | "check-out" | null;