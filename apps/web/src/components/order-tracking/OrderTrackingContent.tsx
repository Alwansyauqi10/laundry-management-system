import type { Order } from "@/lib/order.api";
import TrackingHeader from "./TrackingHeader";
import TrackingStatusCard from "./TrackingStatusCard";
import OrderProgress from "./OrderProgress";
import PickupDetailsCard from "./PickupDetailsCard";
import TrackingInfoNotice from "./TrackingInfoNotice";

export default function OrderTrackingContent({ order }: { order: Order }) {
  return (
    <>
      <TrackingHeader />
      <TrackingStatusCard status={order.status} />

      <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h3 className="mb-6 text-lg font-bold text-[#102B55]">
            Order Progress
          </h3>
          <OrderProgress
            status={order.status}
            histories={order.statusHistories ?? []}
          />
        </section>

        <div className="space-y-6">
          <PickupDetailsCard order={order} />
          <TrackingInfoNotice />
        </div>
      </div>
    </>
  );
}
