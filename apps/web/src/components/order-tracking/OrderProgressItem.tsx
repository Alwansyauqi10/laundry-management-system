import { CheckCircle2, Clock } from "lucide-react";
import type { OrderStatus } from "@/lib/order.api";
import { formatTrackingDateTime } from "@/utils/order-tracking.utils";

interface OrderProgressItemProps {
  status: OrderStatus;
  label: string;
  index: number;
  currentIndex: number;
  timestamp?: string;
  last: boolean;
}

export default function OrderProgressItem({
  status,
  label,
  index,
  currentIndex,
  timestamp,
  last,
}: OrderProgressItemProps) {
  const completed = index < currentIndex;
  const current = index === currentIndex;
  const active = completed || current;

  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full ${
            active
              ? "bg-[#1557C0] text-white"
              : "border-2 border-gray-200 bg-white text-gray-400"
          }`}
        >
          {completed ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : current ? (
            <Clock className="h-4 w-4" />
          ) : (
            <span className="text-xs">{index + 1}</span>
          )}
        </div>
        {!last && (
          <div
            className={`h-9 w-0.5 ${completed ? "bg-[#1557C0]" : "bg-gray-200"}`}
          />
        )}
      </div>

      <div className="pb-5">
        <p
          className={`pt-1.5 text-sm ${active ? "font-semibold text-[#1557C0]" : "text-gray-400"}`}
        >
          {label}
          {current && (
            <span className="ml-2 rounded-full bg-blue-50 px-2 py-1 text-xs text-[#1557C0]">
              Current
            </span>
          )}
        </p>
        {timestamp && (
          <p className="mt-1 text-xs text-gray-400">
            {formatTrackingDateTime(timestamp)}
          </p>
        )}
      </div>
    </div>
  );
}
