import type { OrderStatus } from "@/lib/order.api";
import { trackingSteps } from "@/utils/order-tracking.utils";
import OrderProgressItem from "./OrderProgressItem";

interface OrderProgressProps {
  status: OrderStatus;
  histories: { status: OrderStatus; createdAt: string }[];
}

export default function OrderProgress({
  status,
  histories,
}: OrderProgressProps) {
  const currentIndex = trackingSteps.findIndex(
    (step) => step.status === status,
  );

  return (
    <div className="space-y-0">
      {trackingSteps.map((step, index) => (
        <OrderProgressItem
          key={step.status}
          {...step}
          index={index}
          currentIndex={currentIndex}
          timestamp={
            histories.find((item) => item.status === step.status)?.createdAt
          }
          last={index === trackingSteps.length - 1}
        />
      ))}
    </div>
  );
}
