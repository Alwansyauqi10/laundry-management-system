import { useEffect, useRef } from "react";
import { CarIcon } from "@/components/ui/car";
import type { CarIconHandle } from "@/components/ui/car";
import type { OrderStatus } from "@/lib/order.api";
import { trackingSteps } from "@/utils/order-tracking.utils";

interface TrackingStatusCardProps {
  status: OrderStatus;
}

function getStatusLabel(status: OrderStatus) {
  return (
    trackingSteps.find((step) => step.status === status)?.label ??
    "Order Status"
  );
}

function getStatusDescription(status: OrderStatus) {
  if (status === "WAITING_FOR_PICKUP") {
    return "Your pickup request has been received. Please wait while we arrange a driver to collect your laundry.";
  }
  return "Your laundry order is being processed. Follow the timeline below for the latest progress.";
}

export default function TrackingStatusCard({
  status,
}: TrackingStatusCardProps) {
  const carRef = useRef<CarIconHandle>(null);

  useEffect(() => {
    carRef.current?.startAnimation();
    return () => carRef.current?.stopAnimation();
  }, []);

  return (
    <section className="mb-6 rounded-2xl border bg-white p-6 shadow-sm">
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-blue-50 text-[#1557C0]">
          <CarIcon ref={carRef} size={76} />
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1557C0]">
          {status.replaceAll("_", " ")}
        </span>
        <h2 className="mt-4 text-xl font-bold text-[#102B55] md:text-2xl">
          {getStatusLabel(status)}
        </h2>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-gray-500">
          {getStatusDescription(status)}
        </p>
      </div>
    </section>
  );
}
