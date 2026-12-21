
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface DashboardProgressProps {
  title?: string;
  description?: string;
  completed: number;
  total: number;
  percentage: number;
}

const DashboardProgress = ({
  title = "Today's Progress",
  description = "Track your work completion for today.",
  completed,
  total,
  percentage,
}: DashboardProgressProps) => {
  const safePercentage = Math.min(
    100,
    Math.max(0, percentage),
  );

  return (
    <Card className="border border-slate-200 bg-white shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <CardTitle className="text-base font-semibold text-slate-900">
              {title}
            </CardTitle>

            <CardDescription>
              {description}
            </CardDescription>
          </div>

          <span className="text-2xl font-bold text-[#0F4C81]">
            {safePercentage}%
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div
          role="progressbar"
          aria-label="Task completion progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={safePercentage}
          className="h-3 w-full overflow-hidden rounded-full bg-slate-100"
        >
          <div
            className="h-full rounded-full bg-[#0F4C81] transition-all duration-500"
            style={{
              width: `${safePercentage}%`,
            }}
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <p className="text-slate-600">
            <span className="font-semibold text-slate-900">
              {completed}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-900">
              {total}
            </span>{" "}
            tasks completed
          </p>

          <span className="text-xs font-medium text-slate-500">
            {total === 0 ? "No tasks yet" : "Completion"}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardProgress;
