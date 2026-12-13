import { useCallback, useEffect, useRef, useState } from "react";

import {
  clockIn,
  clockOut,
  getMyAttendance,
} from "@/services/attendance.service";

import type {
  AttendanceConfirmation,
  AttendanceRecord,
  AttendanceStatus,
} from "@/features/attendance/attendance.types";

import {
  getErrorMessage,
  getLocalDate,
  getMonthValue,
  ITEMS_PER_PAGE,
} from "@/features/attendance/attendance.utils";

export function useAttendance() {
  const today = getLocalDate();

  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [todayAttendance, setTodayAttendance] =
    useState<AttendanceRecord | null>(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [confirmation, setConfirmation] =
    useState<AttendanceConfirmation>(null);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<AttendanceStatus>("ALL");
  const [monthFilter, setMonthFilter] = useState(getMonthValue(today));

  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const requestId = useRef(0);

  // Debounce search
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [search]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, statusFilter, monthFilter]);

  // Fetch today's attendance
  const fetchTodayAttendance = useCallback(async () => {
    try {
      const response = await getMyAttendance({
        page: 1,
        take: 31,
        month: getMonthValue(today),
        status: "ALL",
      });

      const record =
        response.data.find(
          (item) => item.date.slice(0, 10) === today,
        ) ?? null;

      setTodayAttendance(record);
    } catch {
      // History request handles the main page error.
    }
  }, [today]);

  // Fetch attendance history
  const fetchAttendance = useCallback(async () => {
    const currentRequestId = ++requestId.current;

    try {
      setLoading(true);
      setError("");

      const response = await getMyAttendance({
        page: currentPage,
        take: ITEMS_PER_PAGE,
        search: debouncedSearch || undefined,
        month: monthFilter || undefined,
        status: statusFilter,
      });

      // Ignore older requests if a newer request has started.
      if (currentRequestId !== requestId.current) return;

      setAttendance(response.data ?? []);
      setTotalRecords(response.meta?.total ?? 0);
      setTotalPages(Math.max(1, response.meta?.totalPages ?? 1));
    } catch (err) {
      if (currentRequestId !== requestId.current) return;

      setError(
        getErrorMessage(err, "Failed to load attendance data."),
      );
    } finally {
      if (currentRequestId === requestId.current) {
        setLoading(false);
      }
    }
  }, [currentPage, debouncedSearch, monthFilter, statusFilter]);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);

  useEffect(() => {
    fetchTodayAttendance();
  }, [fetchTodayAttendance]);

  // Check In
  const handleClockIn = async () => {
    try {
      setSubmitting(true);
      setError("");

      await clockIn();

      setConfirmation(null);

      await Promise.all([
        fetchTodayAttendance(),
        fetchAttendance(),
      ]);
    } catch (err) {
      setError(getErrorMessage(err, "Failed to check in."));
    } finally {
      setSubmitting(false);
    }
  };

  // Check Out
  const handleClockOut = async () => {
    try {
      setSubmitting(true);
      setError("");

      await clockOut();

      setConfirmation(null);

      await Promise.all([
        fetchTodayAttendance(),
        fetchAttendance(),
      ]);
    } catch (err) {
      setError(getErrorMessage(err, "Failed to check out."));
    } finally {
      setSubmitting(false);
    }
  };

  const isCheckedIn = Boolean(todayAttendance);
  const isCheckedOut = Boolean(todayAttendance?.clockOutAt);

  return {
    today,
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
  };
}