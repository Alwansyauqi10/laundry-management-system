import type { AdminOrder } from "@/lib/admin-order.api";

const STATUS_LABELS: Record<string, string> = {
  WAITING_FOR_PICKUP: "Waiting for pickup",
  ON_THE_WAY_TO_OUTLET: "On the way to outlet",
  ARRIVED_AT_OUTLET: "Arrived at outlet",
  WASHING: "Washing",
  IRONING: "Ironing",
  PACKING: "Packing",
  WAITING_FOR_PAYMENT: "Waiting for payment",
  READY_FOR_DELIVERY: "Ready for delivery",
  ON_DELIVERY: "On delivery",
  RECEIVED_BY_CUSTOMER: "Received by customer",
};

const STEP_LABELS: Record<string, string> = {
  PICKUP: "Pickup",
  WASHING: "Washing",
  IRONING: "Ironing",
  PACKING: "Packing",
  DELIVERY: "Delivery",
};

export function formatOrderStatus(order: AdminOrder) {
  if (order.confirmedAt) {
    return "Completed";
  }

  return STATUS_LABELS[order.status];
}

export function isWaitingForCustomer(order: AdminOrder) {
  if (order.confirmedAt) {
    return false;
  }

  return (
    order.status === "ON_DELIVERY" || order.status === "RECEIVED_BY_CUSTOMER"
  );
}

export function formatStep(step: string) {
  return STEP_LABELS[step];
}

export function formatDateTime(value: string | null) {
  if (!value) {
    return "-";
  }

  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
