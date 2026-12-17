export type AttendanceReportRole = "ALL" | "WORKER" | "DRIVER";

export type AttendanceReportStatus =
  | "ALL"
  | "COMPLETED"
  | "INCOMPLETE"
  | "NOT_CHECKED_IN";

export interface AttendanceReportQuery {
  date?: string;
  outletId?: string;
  role?: AttendanceReportRole;
  status?: AttendanceReportStatus;
  search?: string;
  page?: number;
  take?: number;
}

export interface AttendanceReportSummary {
  totalEmployees: number;
  checkedIn: number;
  completed: number;
  incomplete: number;
  notCheckedIn: number;
}

export interface AttendanceReportRecord {
  id: string;
  userId: string;
  employeeName: string;
  employeeEmail: string;
  role: "WORKER" | "DRIVER";
  outletId: string;
  outletName: string;
  attendanceId: string | null;
  clockInAt: string | null;
  clockOutAt: string | null;
  workingMinutes: number | null;
  status: Exclude<AttendanceReportStatus, "ALL">;
}

export interface AttendanceReportMeta {
  page: number;
  take: number;
  total: number;
  totalPages: number;
}

export interface AttendanceReportResponse {
  message: string;
  date: string;
  summary: AttendanceReportSummary;
  data: AttendanceReportRecord[];
  meta: AttendanceReportMeta;
}

export interface OutletOption {
  id: string;
  name: string;
}