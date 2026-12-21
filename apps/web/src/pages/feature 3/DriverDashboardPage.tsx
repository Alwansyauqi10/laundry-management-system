import {
  CheckCircle2,
  ClipboardList,
  Clock3,
  Package,
  Truck,
} from "lucide-react";

import DashboardStatCard from "@/components/dashboard/DashboardStatCard";
import DashboardProgress from "@/components/dashboard/DashboardProgress";
import DashboardAttendance from "@/components/dashboard/DashboardAttendance";
import DashboardTaskList from "@/components/dashboard/DashboardTaskList";

import { useDriverDashboard } from "@/hooks/dashboard/useDriverDashboard";
import { useDashboardAttendance } from "@/hooks/dashboard/useDashboardAttendance";

import {
  formatDate,
  getErrorMessage,
  getLocalDate,
} from "@/features/attendance/attendance.utils";

const DriverDashboardPage = () => {
  const dashboardQuery = useDriverDashboard();
  const attendanceQuery = useDashboardAttendance();

  const dashboard = dashboardQuery.data;
  const summary = dashboard?.summary;

  const dashboardError = dashboardQuery.isError
    ? getErrorMessage(dashboardQuery.error, "Failed to load driver dashboard.")
    : null;

  const attendanceError = attendanceQuery.isError
    ? getErrorMessage(attendanceQuery.error, "Failed to load attendance data.")
    : null;

  // Convert API tasks into the shared task list format.
  const tasks = (dashboard?.tasks ?? []).map((task) => {
    const destination = [
      task.destination.address,
      task.destination.district,
      task.destination.city,
      task.destination.province,
      task.destination.postalCode,
    ]
      .filter(Boolean)
      .join(", ");

    return {
      id: task.id,
      category: task.type,
      invoiceNumber: task.order.invoiceNumber,
      status: task.status,
      customerName: task.order.customerName,
      description: [
        `Recipient: ${task.destination.recipient}`,
        destination,
        `Phone: ${task.destination.phone}`,
      ].join(" • "),
      startedAt: task.startedAt,
      completedAt: task.completedAt,
      scheduledAt: task.scheduledAt,
    };
  });

  return (
    <div className="space-y-6">
      {/* Page Introduction */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Overview
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Here's your pickup and delivery activity for today.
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <DashboardStatCard
            title="Total Tasks"
            value={summary ? summary.totalTasks : "—"}
            description="Active and completed today"
            icon={ClipboardList}
            tone="blue"
          />

          <DashboardStatCard
            title="Pickup Tasks"
            value={summary ? summary.totalPickupTasks : "—"}
            description="Pickup assignments"
            icon={Package}
            tone="violet"
          />

          <DashboardStatCard
            title="Delivery Tasks"
            value={summary ? summary.totalDeliveryTasks : "—"}
            description="Delivery assignments"
            icon={Truck}
            tone="blue"
          />

          <DashboardStatCard
            title="In Progress"
            value={summary ? summary.inProgress : "—"}
            description="Currently on the move"
            icon={Clock3}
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
          description="Your active pickup and delivery assignments and tasks completed today."
          tasks={tasks}
          isLoading={dashboardQuery.isLoading}
          error={dashboardError}
          emptyTitle="No Tasks Assigned Yet"
          emptyDescription="Your pickup and delivery assignments will appear here."
        />
      </section>
    </div>
  );
};

export default DriverDashboardPage;
