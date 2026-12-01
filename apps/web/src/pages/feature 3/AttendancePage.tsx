import { useMemo, useState } from "react";
import {
  CalendarDays,
  CalendarCheck,
  Clock3,
  CheckCircle2,
  XCircle,
  LogIn,
  LogOut,
  Search,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";

import AttendanceBottomNav from "@/components/dashboard/AttendanceBottomNav";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

// ==========================================
// TYPES
// ==========================================

type AttendanceStatus = "Present" | "Late" | "Absent";

type AttendanceRecord = {
  id: number;
  date: string;
  checkIn: string;
  checkOut: string;
  workingHours: string;
  status: AttendanceStatus;
};

// ==========================================
// MOCK DATA
// ==========================================

const mockAttendance: AttendanceRecord[] = [
  {
    id: 1,
    date: "2026-11-27",
    checkIn: "08:02 AM",
    checkOut: "05:00 PM",
    workingHours: "8h 58m",
    status: "Present",
  },
  {
    id: 2,
    date: "2026-11-26",
    checkIn: "08:15 AM",
    checkOut: "05:10 PM",
    workingHours: "8h 55m",
    status: "Late",
  },
  {
    id: 3,
    date: "2026-11-25",
    checkIn: "-",
    checkOut: "-",
    workingHours: "-",
    status: "Absent",
  },
  {
    id: 4,
    date: "2026-11-24",
    checkIn: "08:00 AM",
    checkOut: "05:00 PM",
    workingHours: "9h 00m",
    status: "Present",
  },
  {
    id: 5,
    date: "2026-11-23",
    checkIn: "08:05 AM",
    checkOut: "05:00 PM",
    workingHours: "8h 55m",
    status: "Present",
  },
  {
    id: 6,
    date: "2026-11-22",
    checkIn: "08:20 AM",
    checkOut: "05:00 PM",
    workingHours: "8h 40m",
    status: "Late",
  },
  {
    id: 7,
    date: "2026-11-21",
    checkIn: "07:55 AM",
    checkOut: "05:00 PM",
    workingHours: "9h 05m",
    status: "Present",
  },
  {
    id: 8,
    date: "2026-11-20",
    checkIn: "-",
    checkOut: "-",
    workingHours: "-",
    status: "Absent",
  },
  {
    id: 9,
    date: "2026-11-19",
    checkIn: "08:03 AM",
    checkOut: "05:00 PM",
    workingHours: "8h 57m",
    status: "Present",
  },
  {
    id: 10,
    date: "2026-11-18",
    checkIn: "08:10 AM",
    checkOut: "05:00 PM",
    workingHours: "8h 50m",
    status: "Late",
  },
];

const ITEMS_PER_PAGE = 5;

// ==========================================
// HELPERS
// ==========================================

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
};

const getTodayDate = () => {
  return new Date().toISOString().slice(0, 10);
};

const getCurrentTime = () => {
  return new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusStyle = (status: AttendanceStatus) => {
  switch (status) {
    case "Present":
      return "bg-green-100 text-green-700";

    case "Late":
      return "bg-amber-100 text-amber-700";

    case "Absent":
      return "bg-red-100 text-red-600";

    default:
      return "bg-slate-100 text-slate-600";
  }
};

// ==========================================
// COMPONENT
// ==========================================

const AttendancePage = () => {
  // Today's Attendance
  const [checkInTime, setCheckInTime] = useState<string | null>(null);
  const [checkOutTime, setCheckOutTime] = useState<string | null>(null);

  // History Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedMonth, setSelectedMonth] = useState("2026-11");
  const [currentPage, setCurrentPage] = useState(1);

  // Today's Status
  const attendanceStatus = checkOutTime
    ? "completed"
    : checkInTime
      ? "working"
      : "not-checked-in";

  const today = getTodayDate();

  const todayLabel = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());

  // ==========================================
  // CHECK IN / CHECK OUT
  // ==========================================

  const handleCheckIn = () => {
    setCheckInTime(getCurrentTime());
  };

  const handleCheckOut = () => {
    if (!checkInTime || checkOutTime) return;

    setCheckOutTime(getCurrentTime());
  };

  // ==========================================
  // FILTER HISTORY
  // ==========================================

  const filteredAttendance = useMemo(() => {
    return mockAttendance.filter((record) => {
      const matchesSearch =
        formatDate(record.date)
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        record.status.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      const matchesMonth =
        selectedMonth === "" || record.date.startsWith(selectedMonth);

      return matchesSearch && matchesStatus && matchesMonth;
    });
  }, [searchQuery, statusFilter, selectedMonth]);

  // ==========================================
  // PAGINATION
  // ==========================================

  const totalPages = Math.ceil(filteredAttendance.length / ITEMS_PER_PAGE);

  const paginatedAttendance = filteredAttendance.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const startRecord =
    filteredAttendance.length === 0
      ? 0
      : (currentPage - 1) * ITEMS_PER_PAGE + 1;

  const endRecord = Math.min(
    currentPage * ITEMS_PER_PAGE,
    filteredAttendance.length,
  );

  const handleResetFilter = () => {
    setSearchQuery("");
    setStatusFilter("All");
    setSelectedMonth("2026-11");
    setCurrentPage(1);
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleStatusFilter = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleMonthFilter = (value: string) => {
    setSelectedMonth(value);
    setCurrentPage(1);
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <>
      <main className="min-h-screen space-y-6 bg-[#F8FAFC] pb-20 lg:pb-5">
        {/* ================================== */}
        {/* PAGE HEADER */}
        {/* ================================== */}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
              Attendance
            </h1>

            {/* <p className="mt-1 text-sm text-slate-500">
              Manage your daily attendance and view your attendance history.
            </p> */}
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-600">
            <CalendarDays size={17} className="text-[#0F4C81]" />
            <span>{todayLabel}</span>
          </div>
        </div>

        {/* ================================== */}
        {/* TODAY'S ATTENDANCE + OVERVIEW */}
        {/* ================================== */}

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.1fr_0.9fr]">
          {/* TODAY'S ATTENDANCE */}

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">
                Today's Attendance
              </h2>

              {attendanceStatus === "not-checked-in" && (
                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
                  ● Not Checked In
                </span>
              )}

              {attendanceStatus === "working" && (
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                  ● Currently Working
                </span>
              )}

              {attendanceStatus === "completed" && (
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  ● Completed
                </span>
              )}
            </div>

            {/* Scheduled Working Hours */}

            <div className="mt-5">
              <h3 className="text-3xl font-bold tracking-tight text-[#0F172A]">
                08:00 AM
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Scheduled working hours
              </p>
            </div>

            {/* Check In / Check Out Cards */}

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2 text-[#0F4C81]">
                  <CalendarCheck size={18} />

                  <span className="text-xs font-semibold text-slate-700">
                    Check In
                  </span>
                </div>

                <p className="mt-3 text-lg font-bold text-slate-900">
                  {checkInTime || "--:--"}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2 text-[#0F4C81]">
                  <Clock3 size={18} />

                  <span className="text-xs font-semibold text-slate-700">
                    Check Out
                  </span>
                </div>

                <p className="mt-3 text-lg font-bold text-slate-900">
                  {checkOutTime || "--:--"}
                </p>
              </div>
            </div>

            {/* ACTION BUTTON */}

            <div className="mt-5">
              {attendanceStatus === "not-checked-in" && (
                <button
                  type="button"
                  onClick={handleCheckIn}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F4C81] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0B3B65]"
                >
                  <LogIn size={17} />
                  Check In Now
                </button>
              )}

              {attendanceStatus === "working" && (
                <button
                  type="button"
                  onClick={handleCheckOut}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#2563EB] bg-white px-4 py-3 text-sm font-semibold text-[#2563EB] transition hover:bg-blue-50"
                >
                  <LogOut size={17} />
                  Check Out
                </button>
              )}

              {attendanceStatus === "completed" && (
                <div className="flex w-full items-center justify-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                  <CheckCircle2 size={18} />
                  Attendance Completed
                </div>
              )}
            </div>
          </section>

          {/* ATTENDANCE OVERVIEW */}

          <section className="flex min-h-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:min-h-[350px] md:p-6">
            {/* HEADER */}
            <div className="mb-5">
              <h2 className="text-base font-bold text-slate-900">
                Attendance Overview
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Your attendance summary this month
              </p>
            </div>

            {/* STATISTICS */}
            <div className="grid flex-1 grid-cols-1 content-start gap-3 sm:grid-cols-3 sm:content-center">
              {/* PRESENT */}
              <div className="flex min-h-[76px] items-center gap-3 rounded-xl border border-green-100 bg-green-50 p-3 transition-colors hover:bg-green-100/70 sm:min-h-[140px] sm:flex-col sm:items-start sm:justify-center sm:gap-3 sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-500 text-white">
                  <CheckCircle2 size={21} />
                </div>

                <div className="min-w-0 flex-1 sm:flex-none">
                  <p className="text-xs font-semibold text-slate-700">
                    Present
                  </p>

                  <h3 className="mt-1 text-2xl font-bold leading-none text-slate-900">
                    18
                  </h3>
                </div>

                <span className="shrink-0 text-xs font-semibold text-green-700 sm:mt-1">
                  +12%
                </span>
              </div>

              {/* LATE */}
              <div className="flex min-h-[76px] items-center gap-3 rounded-xl border border-amber-100 bg-amber-50 p-3 transition-colors hover:bg-amber-100/70 sm:min-h-[140px] sm:flex-col sm:items-start sm:justify-center sm:gap-3 sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
                  <Clock3 size={21} />
                </div>

                <div className="min-w-0 flex-1 sm:flex-none">
                  <p className="text-xs font-semibold text-slate-700">Late</p>

                  <h3 className="mt-1 text-2xl font-bold leading-none text-slate-900">
                    2
                  </h3>
                </div>

                <span className="shrink-0 text-xs font-semibold text-amber-700 sm:mt-1">
                  -33%
                </span>
              </div>

              {/* ABSENT */}
              <div className="flex min-h-[76px] items-center gap-3 rounded-xl border border-red-100 bg-red-50 p-3 transition-colors hover:bg-red-100/70 sm:min-h-[140px] sm:flex-col sm:items-start sm:justify-center sm:gap-3 sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500 text-white">
                  <XCircle size={21} />
                </div>

                <div className="min-w-0 flex-1 sm:flex-none">
                  <p className="text-xs font-semibold text-slate-700">Absent</p>

                  <h3 className="mt-1 text-2xl font-bold leading-none text-slate-900">
                    1
                  </h3>
                </div>

                <span className="shrink-0 text-xs font-semibold text-red-600 sm:mt-1">
                  0%
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* ================================== */}
        {/* ATTENDANCE HISTORY */}
        {/* ================================== */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          {/* HISTORY HEADER */}

          <div className="mb-5">
            <h2 className="text-base font-bold text-slate-900">
              Attendance History
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Review your previous attendance records.
            </p>
          </div>

          {/* SEARCH & FILTER */}

          <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[1fr_170px_170px_auto]">
            {/* SEARCH */}

            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search date or status..."
                className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-[#0F4C81] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* STATUS FILTER */}

            <select
              value={statusFilter}
              onChange={(e) => handleStatusFilter(e.target.value)}
              className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#0F4C81]"
            >
              <option value="All">All Status</option>
              <option value="Present">Present</option>
              <option value="Late">Late</option>
              <option value="Absent">Absent</option>
            </select>

            {/* MONTH FILTER */}

            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => handleMonthFilter(e.target.value)}
              className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#0F4C81]"
            />

            {/* RESET */}

            <button
              type="button"
              onClick={handleResetFilter}
              className="flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead>
                <tr className="border-y border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Check In</th>
                  <th className="px-4 py-3">Check Out</th>
                  <th className="px-4 py-3">Working Hours</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {paginatedAttendance.map((record) => (
                  <tr
                    key={record.id}
                    className="border-b border-slate-100 transition hover:bg-slate-50"
                  >
                    <td className="px-4 py-4 font-medium text-slate-800">
                      {formatDate(record.date)}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {record.checkIn}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {record.checkOut}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {record.workingHours}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          record.status,
                        )}`}
                      >
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE HISTORY CARDS */}

          <div className="space-y-3 md:hidden">
            {paginatedAttendance.map((record) => (
              <div
                key={record.id}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-800">
                    {formatDate(record.date)}
                  </h3>

                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${getStatusStyle(
                      record.status,
                    )}`}
                  >
                    {record.status}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-slate-400">Check In</p>

                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      {record.checkIn}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">Check Out</p>

                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      {record.checkOut}
                    </p>
                  </div>

                  <div className="col-span-2 border-t border-slate-100 pt-3">
                    <p className="text-xs text-slate-400">Working Hours</p>

                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      {record.workingHours}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* EMPTY STATE */}

          {paginatedAttendance.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CalendarDays size={36} className="text-slate-300" />

              <h3 className="mt-3 text-sm font-semibold text-slate-700">
                No attendance records found
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                Try changing your search or filter.
              </p>
            </div>
          )}

          {/* PAGINATION */}

          {filteredAttendance.length > 0 && (
            <div className="mt-5 flex flex-col items-center gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:justify-between">
              {/* RECORD COUNT */}
              <p className="text-center text-xs text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-700">
                  {startRecord}-{endRecord}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-700">
                  {filteredAttendance.length}
                </span>{" "}
                records
              </p>

              {/* PAGINATION */}
              <Pagination className="mx-auto w-full justify-center sm:mx-0 sm:w-auto sm:justify-end">
                <PaginationContent className="w-full justify-center sm:w-auto">
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      aria-disabled={currentPage === 1}
                      className={
                        currentPage === 1
                          ? "pointer-events-none opacity-40"
                          : "cursor-pointer"
                      }
                      onClick={(e) => {
                        e.preventDefault();

                        if (currentPage > 1) {
                          setCurrentPage((prev) => prev - 1);
                        }
                      }}
                    />
                  </PaginationItem>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1,
                  ).map((page) => (
                    <PaginationItem key={page}>
                      <PaginationLink
                        href="#"
                        isActive={currentPage === page}
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage(page);
                        }}
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      aria-disabled={currentPage === totalPages}
                      className={
                        currentPage === totalPages
                          ? "pointer-events-none opacity-40"
                          : "cursor-pointer"
                      }
                      onClick={(e) => {
                        e.preventDefault();

                        if (currentPage < totalPages) {
                          setCurrentPage((prev) => prev + 1);
                        }
                      }}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </section>
      </main>

      {/* MOBILE BOTTOM NAVIGATION */}

      <AttendanceBottomNav />
    </>
  );
};

export default AttendancePage;
