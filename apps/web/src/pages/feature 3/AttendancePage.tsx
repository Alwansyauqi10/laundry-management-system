import {
  CalendarDays,
  CheckCircle2,
  CircleAlert,
  Clock3,
  LogIn,
  LogOut,
  Search,
} from "lucide-react";

import { useAttendance } from "@/hooks/attendance/useAttendance";

import {
  formatDate,
  formatDuration,
  formatTime,
  getMonthLabel,
} from "@/features/attendance/attendance.utils";

import type { AttendanceStatus } from "@/features/attendance/attendance.types";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

export default function AttendancePage() {
  const {
    attendance,
    todayAttendance,

    loading,
    submitting,
    error,

    confirmation,
    setConfirmation,

    search,
    setSearch,

    statusFilter,
    setStatusFilter,

    monthFilter,
    setMonthFilter,

    currentPage,
    setCurrentPage,

    totalRecords,
    totalPages,

    isCheckedIn,
    isCheckedOut,

    handleClockIn,
    handleClockOut,
  } = useAttendance();

  const checkoutTime = new Date().toISOString();

  const estimatedWorkingHours = todayAttendance?.clockInAt
    ? formatDuration(todayAttendance.clockInAt, checkoutTime)
    : "-";

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });

  const monthLabel = getMonthLabel(monthFilter);

  const startRecord =
    totalRecords === 0 ? 0 : (currentPage - 1) * 10 + 1;

  const endRecord = Math.min(currentPage * 10, totalRecords);

  const statusBadge = (completed: boolean) => (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        completed
          ? "bg-green-100 text-green-700"
          : "bg-amber-100 text-amber-700"
      }`}
    >
      {completed ? "Completed" : "Incomplete"}
    </span>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Attendance
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your daily attendance and review your history.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-500">
          <CalendarDays size={18} className="text-blue-700" />
          <span>{currentDate}</span>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <CircleAlert size={18} />
          {error}
        </div>
      )}

      {/* Today's Attendance */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Today's Attendance
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Record your attendance for today.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Check In Card */}
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-800 p-3 text-white">
                <LogIn size={22} />
              </div>

              <div>
                <p className="text-sm text-slate-700">Check In</p>

                <h3 className="text-xl font-bold text-slate-900">
                  {loading
                    ? "Loading..."
                    : todayAttendance?.clockInAt
                      ? formatTime(todayAttendance.clockInAt)
                      : "--:--"}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setConfirmation("check-in")}
              disabled={loading || submitting || isCheckedIn}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <LogIn size={17} />

              {submitting
                ? "Processing..."
                : isCheckedIn
                  ? "Already Checked In"
                  : "Check In"}
            </button>
          </div>

          {/* Check Out Card */}
          <div className="rounded-xl border border-green-100 bg-green-50 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-600 p-3 text-white">
                <LogOut size={22} />
              </div>

              <div>
                <p className="text-sm text-slate-700">Check Out</p>

                <h3 className="text-xl font-bold text-slate-900">
                  {loading
                    ? "Loading..."
                    : todayAttendance?.clockOutAt
                      ? formatTime(todayAttendance.clockOutAt)
                      : "--:--"}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setConfirmation("check-out")}
              disabled={
                loading || submitting || !isCheckedIn || isCheckedOut
              }
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <LogOut size={17} />

              {submitting
                ? "Processing..."
                : isCheckedOut
                  ? "Already Checked Out"
                  : "Check Out"}
            </button>
          </div>
        </div>

        {/* Attendance Status */}
        <div
          className={`mt-4 flex items-center gap-2 rounded-lg border p-4 text-sm font-medium ${
            isCheckedOut
              ? "border-green-200 bg-green-50 text-green-700"
              : isCheckedIn
                ? "border-blue-200 bg-blue-50 text-blue-700"
                : "border-amber-200 bg-amber-50 text-amber-700"
          }`}
        >
          {isCheckedOut ? (
            <CheckCircle2 size={19} />
          ) : (
            <Clock3 size={19} />
          )}

          {loading
            ? "Loading attendance status..."
            : isCheckedOut
              ? "Your attendance is completed for today."
              : isCheckedIn
                ? "You have checked in. Don't forget to check out."
                : "You haven't checked in today."}
        </div>
      </section>

      {/* Attendance History */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Attendance History
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Review your previous attendance records.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-5 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_180px_180px]">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search date or outlet..."
              className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as AttendanceStatus)
            }
            className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="ALL">All Status</option>
            <option value="COMPLETED">Completed</option>
            <option value="INCOMPLETE">Incomplete</option>
          </select>

          <input
            type="month"
            value={monthFilter}
            onChange={(event) => setMonthFilter(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <p className="mb-3 text-sm text-slate-500">
          Showing attendance for {monthLabel}
        </p>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-y border-slate-200 bg-slate-50 text-slate-600">
                <th className="px-4 py-4 font-semibold">Date</th>
                <th className="px-4 py-4 font-semibold">Outlet</th>
                <th className="px-4 py-4 font-semibold">Check In</th>
                <th className="px-4 py-4 font-semibold">Check Out</th>
                <th className="px-4 py-4 font-semibold">
                  Working Hours
                </th>
                <th className="px-4 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-slate-500"
                  >
                    Loading attendance history...
                  </td>
                </tr>
              ) : attendance.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-slate-500"
                  >
                    No attendance records found.
                  </td>
                </tr>
              ) : (
                attendance.map((record) => {
                  const completed = Boolean(record.clockOutAt);

                  return (
                    <tr
                      key={record.id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="px-4 py-5 font-medium text-slate-900">
                        {formatDate(record.date)}
                      </td>

                      <td className="px-4 py-5 text-slate-600">
                        {record.outletName || "-"}
                      </td>

                      <td className="px-4 py-5 text-slate-600">
                        {formatTime(record.clockInAt)}
                      </td>

                      <td className="px-4 py-5 text-slate-600">
                        {formatTime(record.clockOutAt)}
                      </td>

                      <td className="px-4 py-5 text-slate-600">
                        {formatDuration(
                          record.clockInAt,
                          record.clockOutAt,
                        )}
                      </td>

                      <td className="px-4 py-5">
                        {statusBadge(completed)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 md:hidden">
          {loading ? (
            <p className="py-8 text-center text-sm text-slate-500">
              Loading attendance history...
            </p>
          ) : attendance.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No attendance records found.
            </p>
          ) : (
            attendance.map((record) => {
              const completed = Boolean(record.clockOutAt);

              return (
                <div
                  key={record.id}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className="font-semibold text-slate-900">
                      {formatDate(record.date)}
                    </p>

                    {statusBadge(completed)}
                  </div>

                  <p className="mb-3 text-xs text-slate-500">
                    {record.outletName || "Outlet unavailable"}
                  </p>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-slate-500">Check In</p>

                      <p className="mt-1 font-medium text-slate-800">
                        {formatTime(record.clockInAt)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">Check Out</p>

                      <p className="mt-1 font-medium text-slate-800">
                        {formatTime(record.clockOutAt)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Working Hours
                      </p>

                      <p className="mt-1 font-medium text-slate-800">
                        {formatDuration(
                          record.clockInAt,
                          record.clockOutAt,
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Pagination */}
        <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row">
          <p className="text-sm text-slate-500">
            Showing {startRecord} - {endRecord} of {totalRecords} records
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1 || loading}
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800">
              {currentPage}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages || loading}
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(totalPages, page + 1),
                )
              }
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Confirmation Dialog */}
      <AlertDialog
        open={confirmation !== null}
        onOpenChange={(open) => {
          if (!open && !submitting) {
            setConfirmation(null);
          }
        }}
      >
        <AlertDialogContent>
          {confirmation === "check-in" ? (
            <>
              <AlertDialogHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <LogIn size={24} />
                </div>

                <AlertDialogTitle>
                  Confirm Check In
                </AlertDialogTitle>

                <AlertDialogDescription>
                  Are you sure you want to check in now? Please make sure
                  you are ready to start your working day.
                </AlertDialogDescription>
              </AlertDialogHeader>

              <div className="rounded-lg bg-blue-50 p-4">
                <p className="text-sm text-slate-500">
                  Check In Time
                </p>

                <p className="mt-1 text-xl font-bold text-slate-900">
                  {formatTime(new Date().toISOString())}
                </p>
              </div>

              <AlertDialogFooter>
                <AlertDialogCancel disabled={submitting}>
                  Cancel
                </AlertDialogCancel>

                <Button
                  type="button"
                  disabled={submitting}
                  onClick={handleClockIn}
                  className="bg-blue-800 hover:bg-blue-900"
                >
                  {submitting ? "Processing..." : "Yes, Check In"}
                </Button>
              </AlertDialogFooter>
            </>
          ) : (
            <>
              <AlertDialogHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <LogOut size={24} />
                </div>

                <AlertDialogTitle>
                  Confirm Check Out
                </AlertDialogTitle>

                <AlertDialogDescription>
                  Are you sure you want to check out? This action will
                  complete your attendance for today.
                </AlertDialogDescription>
              </AlertDialogHeader>

              <div className="space-y-3 rounded-lg bg-green-50 p-4">
                <div className="flex justify-between">
                  <span className="text-sm text-slate-500">
                    Check In
                  </span>

                  <span className="text-sm font-semibold text-slate-900">
                    {formatTime(todayAttendance?.clockInAt ?? null)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-slate-500">
                    Check Out
                  </span>

                  <span className="text-sm font-semibold text-slate-900">
                    {formatTime(checkoutTime)}
                  </span>
                </div>

                <div className="border-t border-green-200 pt-3">
                  <div className="flex justify-between gap-3">
                    <span className="text-sm font-medium text-slate-600">
                      Estimated Working Hours
                    </span>

                    <span className="text-sm font-bold text-slate-900">
                      {estimatedWorkingHours}
                    </span>
                  </div>
                </div>
              </div>

              <AlertDialogFooter>
                <AlertDialogCancel disabled={submitting}>
                  Cancel
                </AlertDialogCancel>

                <Button
                  type="button"
                  disabled={submitting}
                  onClick={handleClockOut}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {submitting ? "Processing..." : "Yes, Check Out"}
                </Button>
              </AlertDialogFooter>
            </>
          )}
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}