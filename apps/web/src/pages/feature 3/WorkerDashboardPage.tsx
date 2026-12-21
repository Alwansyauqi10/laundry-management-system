import { CheckCircle2, ClipboardList, Clock3, ShieldAlert } from "lucide-react";

import DashboardStatCard from "@/components/dashboard/DashboardStatCard";
import DashboardProgress from "@/components/dashboard/DashboardProgress";
import DashboardAttendance from "@/components/dashboard/DashboardAttendance";
import DashboardTaskList from "@/components/dashboard/DashboardTaskList";

import { useWorkerDashboard } from "@/hooks/dashboard/useWorkerDashboard";
import { useDashboardAttendance } from "@/hooks/dashboard/useDashboardAttendance";

import {
  formatDate,
  getErrorMessage,
  getLocalDate,
} from "@/features/attendance/attendance.utils";

const WorkerDashboardPage = () => {
  const dashboardQuery = useWorkerDashboard();
  const attendanceQuery = useDashboardAttendance();

  const dashboard = dashboardQuery.data;
  const summary = dashboard?.summary;

  const dashboardError = dashboardQuery.isError
    ? getErrorMessage(dashboardQuery.error, "Failed to load worker dashboard.")
    : null;

  const attendanceError = attendanceQuery.isError
    ? getErrorMessage(attendanceQuery.error, "Failed to load attendance data.")
    : null;

  // Convert API tasks into the shared task list format.
  const tasks = (dashboard?.tasks ?? []).map((task) => ({
    id: task.id,
    category: task.station,
    invoiceNumber: task.invoiceNumber,
    status: task.status,
    customerName: task.customer.name,
    description: `Outlet: ${task.outlet.name}`,
    startedAt: task.startedAt,
    completedAt: task.completedAt,
  }));

  return (
    <div className="space-y-6">
      {/* Page Introduction */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Overview
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Here's your activity overview for today.
          </p>
        </div>

        <div className="text-sm font-medium text-slate-500">
          {formatDate(dashboard?.date ?? getLocalDate())}
        </div>
      </div>

      {/* Error Message */}
      {dashboardError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {dashboardError}
        </div>
      )}

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-slate-700">
            Work Statistics
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <DashboardStatCard
            title="Total Tasks"
            value={summary ? summary.totalTasks : "—"}
            description="Active and completed today"
            icon={ClipboardList}
            tone="blue"
          />

          <DashboardStatCard
            title="In Progress"
            value={summary ? summary.inProgress : "—"}
            description="Currently being processed"
            icon={Clock3}
            tone="violet"
          />

          <DashboardStatCard
            title="Waiting Approval"
            value={summary ? summary.waitingApproval : "—"}
            description="Waiting for bypass approval"
            icon={ShieldAlert}
            tone="amber"
          />

          <DashboardStatCard
            title="Completed Today"
            value={summary ? summary.completedToday : "—"}
            description="Tasks completed today"
            icon={CheckCircle2}
            tone="green"
          />
        </div>
      </section>

      {/* Progress and Attendance */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {summary ? (
          <DashboardProgress
            title="Today's Progress"
            description="Completion ratio across active tasks and tasks completed today."
            completed={summary.completedToday}
            total={summary.totalTasks}
            percentage={summary.completionPercentage}
          />
        ) : (
          <div className="flex min-h-48 items-center rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
            {dashboardQuery.isLoading
              ? "Loading work progress..."
              : "Work progress is currently unavailable."}
          </div>
        )}

        <DashboardAttendance
          attendance={attendanceQuery.data}
          isLoading={attendanceQuery.isLoading}
          error={attendanceError}
        />
      </section>

      {/* Today's Tasks */}
      <section>
        <DashboardTaskList
          title="Today's Tasks"
          description="Your active processing tasks and work completed today."
          tasks={tasks}
          isLoading={dashboardQuery.isLoading}
          error={dashboardError}
          emptyTitle="No Tasks Assigned Yet"
          emptyDescription="Your assigned washing, ironing, and packing tasks will appear here."
        />
      </section>
    </div>
  );
};

export default WorkerDashboardPage;
