
import { useState } from "react";

import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Download,
  Search,
  UserCheck,
  UserX,
  Users,
} from "lucide-react";

import Pagination from "@/components/Pagination";

import { useAttendanceReport } from "@/hooks/attendance/useAttendanceReport";

import {
  formatDate,
  formatTime,
} from "@/features/attendance/attendance.utils";

import type {
  AttendanceReportRecord,
} from "@/features/attendance-report/attendance-report.types";

import {
  downloadAttendanceReport,
} from "@/services/attendance-report.service";

function formatWorkingHours(minutes: number | null) {
  if (minutes === null) return "-";

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return `${hours}h ${remainingMinutes}m`;
}

function getStatusStyle(status: AttendanceReportRecord["status"]) {
  switch (status) {
    case "COMPLETED":
      return "bg-green-100 text-green-700";

    case "INCOMPLETE":
      return "bg-amber-100 text-amber-700";

    case "NOT_CHECKED_IN":
      return "bg-red-100 text-red-700";

    default:
      return "bg-slate-100 text-slate-700";
  }
}

function getStatusLabel(status: AttendanceReportRecord["status"]) {
  switch (status) {
    case "COMPLETED":
      return "Completed";

    case "INCOMPLETE":
      return "Incomplete";

    case "NOT_CHECKED_IN":
      return "Not Checked In";

    default:
      return status;
  }
}

export default function AttendanceReportPage() {
  const {
    date,
    setDate,

    outletId,
    setOutletId,

    role,
    setRole,

    status,
    setStatus,

    search,
    setSearch,

    currentPage,
    setCurrentPage,

    summary,
    attendance,
    meta,

    outlets,

    loading,
    outletLoading,

    error,
    outletError,
  } = useAttendanceReport();

  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");

  // Download Excel
  const handleDownload = async () => {
    try {
      setExporting(true);
      setExportError("");

      const blob = await downloadAttendanceReport({
        date,
        outletId: outletId || undefined,
        role,
        status,
        search: search.trim() || undefined,
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = `Attendance_Report_${date}.xlsx`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 1000);
    } catch {
      setExportError(
        "Failed to download attendance report. Please try again.",
      );
    } finally {
      setExporting(false);
    }
  };

  const statistics = [
    {
      label: "Total Employees",
      value: summary?.totalEmployees ?? 0,
      icon: Users,
      color: "bg-blue-100 text-blue-700",
    },
    {
      label: "Checked In",
      value: summary?.checkedIn ?? 0,
      icon: UserCheck,
      color: "bg-indigo-100 text-indigo-700",
    },
    {
      label: "Completed",
      value: summary?.completed ?? 0,
      icon: CheckCircle2,
      color: "bg-green-100 text-green-700",
    },
    {
      label: "Incomplete",
      value: summary?.incomplete ?? 0,
      icon: Clock3,
      color: "bg-amber-100 text-amber-700",
    },
    {
      label: "Not Checked In",
      value: summary?.notCheckedIn ?? 0,
      icon: UserX,
      color: "bg-red-100 text-red-700",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Attendance Overview */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-[#102B55]">
              Attendance
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Summary based on the selected date, outlet, and role.
            </p>
          </div>

          {/* Download Excel Button */}
          <button
            type="button"
            onClick={handleDownload}
            disabled={exporting}
            className="flex items-center gap-2 rounded-lg bg-[#16834A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#126C3C] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download
              size={17}
              className={exporting ? "animate-bounce" : ""}
            />

            {exporting ? "Exporting..." : "Download Excel"}
          </button>
        </div>

        {/* Export Error */}
        {exportError && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {exportError}
          </div>
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon size={21} />
                  </div>
                </div>

                <p className="mt-4 text-sm font-medium text-gray-500">
                  {item.label}
                </p>

                <p className="mt-1 text-3xl font-bold text-[#102B55]">
                  {loading
                    ? "—"
                    : item.value.toLocaleString("id-ID")}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Attendance Records */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5">
          <h2 className="text-lg font-semibold text-[#102B55]">
            Attendance Records
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View and filter attendance records for all employees.
          </p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-5 sm:grid-cols-2 xl:grid-cols-5">
          {/* Search */}
          <div className="relative min-w-0">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search employee..."
              className="w-full min-w-0 rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Date */}
          <div className="relative min-w-0">
            <CalendarDays
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="w-full min-w-0 rounded-lg border border-slate-200 py-2.5 pl-10 pr-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          {/* Outlet */}
          <select
            value={outletId}
            onChange={(event) => setOutletId(event.target.value)}
            disabled={outletLoading}
            className="w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 disabled:opacity-50"
          >
            <option value="">
              {outletLoading ? "Loading outlets..." : "All Outlets"}
            </option>

            {outlets.map((outlet) => (
              <option key={outlet.id} value={outlet.id}>
                {outlet.name}
              </option>
            ))}
          </select>

          {/* Role */}
          <select
            value={role}
            onChange={(event) =>
              setRole(event.target.value as typeof role)
            }
            className="w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="ALL">All Roles</option>
            <option value="WORKER">Worker</option>
            <option value="DRIVER">Driver</option>
          </select>

          {/* Status */}
          <select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as typeof status)
            }
            className="w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="ALL">All Status</option>
            <option value="COMPLETED">Completed</option>
            <option value="INCOMPLETE">Incomplete</option>
            <option value="NOT_CHECKED_IN">Not Checked In</option>
          </select>
        </div>

        {/* Error Message */}
        {error && (
          <div className="m-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {outletError && (
          <div className="mx-5 mt-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Failed to load outlet filters: {outletError}
          </div>
        )}

        {/* Table Information */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
          <p className="text-sm font-medium text-slate-700">
            {date
              ? `Attendance for ${formatDate(date)}`
              : "Attendance Records"}
          </p>

          <p className="text-sm text-gray-500">
            {loading
              ? "Loading records..."
              : `Showing ${attendance.length} of ${meta?.total ?? 0} records`}
          </p>
        </div>

        {/* Attendance Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead>
              <tr className="border-y border-slate-200 bg-slate-50 text-slate-600">
                <th className="px-5 py-4 font-semibold">
                  Employee
                </th>

                <th className="px-5 py-4 font-semibold">
                  Role
                </th>

                <th className="px-5 py-4 font-semibold">
                  Outlet
                </th>

                <th className="px-5 py-4 font-semibold">
                  Check In
                </th>

                <th className="px-5 py-4 font-semibold">
                  Check Out
                </th>

                <th className="px-5 py-4 font-semibold">
                  Working Hours
                </th>

                <th className="px-5 py-4 font-semibold">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-12 text-center text-gray-500"
                  >
                    Loading attendance records...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-12 text-center text-red-500"
                  >
                    Unable to load attendance records.
                  </td>
                </tr>
              ) : attendance.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-12 text-center text-gray-500"
                  >
                    No attendance records found.
                  </td>
                </tr>
              ) : (
                attendance.map((record) => (
                  <tr
                    key={record.id}
                    className="border-b border-slate-100 transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#102B55]">
                        {record.employeeName}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {record.employeeEmail}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {record.role === "WORKER" ? "Worker" : "Driver"}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {record.outletName}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {formatTime(record.clockInAt)}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {formatTime(record.clockOutAt)}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {formatWorkingHours(record.workingMinutes)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(record.status)}`}
                      >
                        {getStatusLabel(record.status)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="border-t border-slate-100 px-5 py-4">
          <Pagination
            page={currentPage}
            totalPages={meta?.totalPages ?? 1}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>
    </div>
  );
}
