
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  CircleDashed,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { AttendanceRecord } from "@/features/attendance/attendance.types";

import {
  formatDate,
  formatTime,
  getLocalDate,
} from "@/features/attendance/attendance.utils";

interface DashboardAttendanceProps {
  attendance: AttendanceRecord | null | undefined;
  isLoading?: boolean;
  error?: string | null;
}

const DashboardAttendance = ({
  attendance,
  isLoading = false,
  error,
}: DashboardAttendanceProps) => {
//   const isCheckedIn = Boolean(attendance);
  const isCheckedOut = Boolean(attendance?.clockOutAt);

  const status = !attendance
    ? "Not Checked In"
    : isCheckedOut
      ? "Completed"
      : "In Progress";

  const statusStyles = !attendance
    ? "bg-slate-100 text-slate-600"
    : isCheckedOut
      ? "bg-emerald-50 text-emerald-700"
      : "bg-blue-50 text-blue-700";

  const today = attendance?.date ?? getLocalDate();

  return (
    <Card className="border border-slate-200 bg-white shadow-sm">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <CardTitle className="text-base font-semibold text-slate-900">
              Attendance Today
            </CardTitle>

            <CardDescription>
              Your attendance record for today.
            </CardDescription>
          </div>

          {!isLoading && !error && (
            <span
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${statusStyles}`}
            >
              {status}
            </span>
          )}
        </div>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-4 w-32 rounded bg-slate-100" />

            <div className="grid grid-cols-2 gap-3">
              <div className="h-20 rounded-xl bg-slate-100" />
              <div className="h-20 rounded-xl bg-slate-100" />
            </div>

            <div className="h-4 w-40 rounded bg-slate-100" />
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <CalendarDays size={16} />
              <span>{formatDate(today)}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="mb-2 flex items-center gap-2 text-slate-500">
                  <Clock3 size={16} />
                  <span className="text-xs font-medium">
                    Clock In
                  </span>
                </div>

                <p className="text-lg font-semibold text-slate-900">
                  {attendance
                    ? formatTime(attendance.clockInAt)
                    : "--:--"}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <div className="mb-2 flex items-center gap-2 text-slate-500">
                  <CheckCircle2 size={16} />
                  <span className="text-xs font-medium">
                    Clock Out
                  </span>
                </div>

                <p className="text-lg font-semibold text-slate-900">
                  {formatTime(attendance?.clockOutAt ?? null)}
                </p>
              </div>
            </div>

            {attendance ? (
              <div className="flex items-center gap-2 border-t border-slate-100 pt-3 text-sm text-slate-500">
                <MapPin size={16} className="shrink-0" />
                <span>{attendance.outletName}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-700">
                <CircleDashed size={17} className="shrink-0" />
                <span>
                  You have not checked in today.
                </span>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DashboardAttendance;
