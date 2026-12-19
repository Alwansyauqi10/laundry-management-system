import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  getAttendanceReport,
} from "@/services/attendance-report.service";

import {
  getAllOutlets,
} from "@/services/outlet.service";

import {
  getErrorMessage,
  getLocalDate,
} from "@/features/attendance/attendance.utils";

import type {
  AttendanceReportResponse,
  AttendanceReportRole,
  AttendanceReportStatus,
  OutletOption,
} from "@/features/attendance-report/attendance-report.types";

export function useAttendanceReport() {
  // Filters
  const [date, setDate] = useState(getLocalDate());
  const [outletId, setOutletId] = useState("");
  const [role, setRole] =
    useState<AttendanceReportRole>("ALL");
  const [status, setStatus] =
    useState<AttendanceReportStatus>("ALL");

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  // Data
  const [report, setReport] =
    useState<AttendanceReportResponse | null>(null);

  const [outlets, setOutlets] = useState<OutletOption[]>([]);

  // Loading and error
  const [loading, setLoading] = useState(true);
  const [outletLoading, setOutletLoading] = useState(true);
  const [error, setError] = useState("");
  const [outletError, setOutletError] = useState("");

  const requestId = useRef(0);

  // Debounce search
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [search]);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [date, outletId, role, status, debouncedSearch]);

  // Fetch outlets
  const fetchOutlets = useCallback(async () => {
    try {
      setOutletLoading(true);
      setOutletError("");

      const result = await getAllOutlets();

      setOutlets(result);
    } catch (err) {
      setOutletError(
        getErrorMessage(err, "Failed to load outlets."),
      );
    } finally {
      setOutletLoading(false);
    }
  }, []);

  // Fetch attendance report
  const fetchReport = useCallback(async () => {
    const currentRequestId = ++requestId.current;

    try {
      setLoading(true);
      setError("");

      const response = await getAttendanceReport({
        date,
        outletId: outletId || undefined,
        role,
        status,
        search: debouncedSearch || undefined,
        page: currentPage,
        take: ITEMS_PER_PAGE,
      });

      // Ignore older requests
      if (currentRequestId !== requestId.current) {
        return;
      }

      setReport(response);
    } catch (err) {
      if (currentRequestId !== requestId.current) {
        return;
      }

      setError(
        getErrorMessage(
          err,
          "Failed to load attendance report.",
        ),
      );
    } finally {
      if (currentRequestId === requestId.current) {
        setLoading(false);
      }
    }
  }, [
    date,
    outletId,
    role,
    status,
    debouncedSearch,
    currentPage,
  ]);

  // Initial outlet fetch
  useEffect(() => {
    fetchOutlets();
  }, [fetchOutlets]);

  // Fetch report when filters or page change
  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  return {
    // Filters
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

    // Pagination
    currentPage,
    setCurrentPage,

    // Data
    report,
    summary: report?.summary ?? null,
    attendance: report?.data ?? [],
    meta: report?.meta ?? null,

    outlets,

    // Loading
    loading,
    outletLoading,

    // Error
    error,
    outletError,

    // Refresh
    refresh: fetchReport,
    refreshOutlets: fetchOutlets,
  };
}