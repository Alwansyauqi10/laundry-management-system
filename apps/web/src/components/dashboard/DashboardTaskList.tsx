
import {
  Clock3,
  MapPin,
  Package,
  UserRound,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type {
  DashboardTaskListItem,
} from "@/features/dashboard/dashboard.types";

import {
  formatTime,
} from "@/features/attendance/attendance.utils";

interface DashboardTaskListProps {
  title: string;
  description?: string;
  tasks: DashboardTaskListItem[];
  isLoading?: boolean;
  error?: string | null;
  emptyTitle?: string;
  emptyDescription?: string;
}

const getStatusLabel = (status: string) => {
  switch (status) {
    case "IN_PROGRESS":
      return "In Progress";

    case "WAITING_BYPASS":
      return "Waiting Approval";

    case "COMPLETED":
      return "Completed";

    default:
      return status.replaceAll("_", " ");
  }
};

const getStatusStyle = (status: string) => {
  switch (status) {
    case "IN_PROGRESS":
      return "bg-blue-50 text-blue-700";

    case "WAITING_BYPASS":
      return "bg-amber-50 text-amber-700";

    case "COMPLETED":
      return "bg-emerald-50 text-emerald-700";

    default:
      return "bg-slate-100 text-slate-600";
  }
};

const formatCategory = (category: string) => {
  switch (category) {
    case "WASHING":
      return "Washing";

    case "IRONING":
      return "Ironing";

    case "PACKING":
      return "Packing";

    case "PICKUP":
      return "Pickup";

    case "DELIVERY":
      return "Delivery";

    default:
      return category.replaceAll("_", " ");
  }
};

const formatDateTime = (value: string) => {
  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  });
};

const DashboardTaskList = ({
  title,
  description,
  tasks,
  isLoading = false,
  error,
  emptyTitle = "No Tasks Assigned Yet",
  emptyDescription = "Your assigned tasks will appear here.",
}: DashboardTaskListProps) => {
  return (
    <Card className="border border-slate-200 bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-slate-900">
          {title}
        </CardTitle>

        {description && (
          <CardDescription>
            {description}
          </CardDescription>
        )}
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="space-y-3 animate-pulse">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-100 p-4"
              >
                <div className="mb-3 flex justify-between gap-3">
                  <div className="h-4 w-28 rounded bg-slate-100" />
                  <div className="h-5 w-20 rounded-full bg-slate-100" />
                </div>

                <div className="mb-3 h-4 w-40 rounded bg-slate-100" />
                <div className="h-3 w-56 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        ) : tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 px-4 py-10 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
              <Package size={22} className="text-slate-400" />
            </div>

            <h3 className="text-sm font-semibold text-slate-800">
              {emptyTitle}
            </h3>

            <p className="mt-1 max-w-xs text-xs text-slate-500">
              {emptyDescription}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={`${task.category}-${task.id}`}
                className="rounded-xl border border-slate-200 p-4 transition-colors hover:border-slate-300"
              >
                {/* Task Header */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">
                      {task.invoiceNumber}
                    </p>

                    <span className="inline-flex rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                      {formatCategory(task.category)}
                    </span>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(task.status)}`}
                  >
                    {getStatusLabel(task.status)}
                  </span>
                </div>

                {/* Customer */}
                <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                  <UserRound
                    size={16}
                    className="shrink-0 text-slate-400"
                  />

                  <span>{task.customerName}</span>
                </div>

                {/* Task Description */}
                <div className="mt-2 flex items-start gap-2 text-sm text-slate-500">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-slate-400"
                  />

                  <p className="line-clamp-2">
                    {task.description}
                  </p>
                </div>

                {/* Task Time */}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  {task.scheduledAt && (
                    <span className="flex items-center gap-1.5">
                      <Clock3 size={14} />
                      Scheduled: {formatDateTime(task.scheduledAt)}
                    </span>
                  )}

                  {!task.scheduledAt && (
                    <span className="flex items-center gap-1.5">
                      <Clock3 size={14} />
                      Started: {formatTime(task.startedAt)}
                    </span>
                  )}

                  {task.completedAt && (
                    <span className="flex items-center gap-1.5">
                      <Clock3 size={14} />
                      Completed: {formatTime(task.completedAt)}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DashboardTaskList;
