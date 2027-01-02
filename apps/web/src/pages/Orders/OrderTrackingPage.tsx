import { useParams } from "react-router-dom";
import { useOrderById } from "@/hooks/order/useOrders";

import TrackingPageLayout from "@/components/order-tracking/TrackingPageLayout";
import OrderTrackingContent from "@/components/order-tracking/OrderTrackingContent";
import TrackingLoading from "@/components/order-tracking/TrackingLoading";
import TrackingError from "@/components/order-tracking/TrackingError";

export default function OrderTrackingPage() {
  const { orderId } = useParams();
  const { data: order, isLoading, isError } = useOrderById(orderId ?? "");

  return (
    <TrackingPageLayout>
      {isLoading ? (
        <TrackingLoading />
      ) : isError || !order ? (
        <TrackingError />
      ) : (
        <OrderTrackingContent order={order} />
      )}
    </TrackingPageLayout>
  );
}
