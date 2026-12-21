
import type { LucideIcon } from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

type StatTone = "blue" | "green" | "amber" | "violet" | "slate";

interface DashboardStatCardProps {
  title: string;
  value: number | string;
  description?: string;
  icon: LucideIcon;
  tone?: StatTone;
}

const toneStyles: Record<
  StatTone,
  {
    iconBackground: string;
    iconColor: string;
  }
> = {
  blue: {
    iconBackground: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  green: {
    iconBackground: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  amber: {
    iconBackground: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  violet: {
    iconBackground: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  slate: {
    iconBackground: "bg-slate-100",
    iconColor: "text-slate-600",
  },
};

const DashboardStatCard = ({
  title,
  value,
  description,
  icon: Icon,
  tone = "blue",
}: DashboardStatCardProps) => {
  const styles = toneStyles[tone];

  return (
    <Card className="border border-slate-200 bg-white shadow-sm">
      <CardContent className="flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-2">
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <p className="text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </p>

          {description && (
            <p className="text-xs text-slate-500">
              {description}
            </p>
          )}
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${styles.iconBackground}`}
        >
          <Icon
            size={21}
            className={styles.iconColor}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardStatCard;
