import type { OrderStatus } from "@/lib/order.api";

export const trackingSteps: {
  status: OrderStatus;
  label: string;
}[] = [
  { status: "WAITING_FOR_PICKUP", label: "Menunggu Penjemputan Driver" },
  { status: "ON_THE_WAY_TO_OUTLET", label: "Laundry Sedang Menuju Outlet" },
  { status: "ARRIVED_AT_OUTLET", label: "Laundry Telah Sampai Outlet" },
  { status: "WASHING", label: "Laundry Sedang Dicuci" },
  { status: "IRONING", label: "Laundry Sedang Disetrika" },
  { status: "PACKING", label: "Laundry Sedang Di Packing" },
  { status: "WAITING_FOR_PAYMENT", label: "Menunggu Pembayaran" },
  { status: "READY_FOR_DELIVERY", label: "Laundry Siap Diantar" },
  { status: "ON_DELIVERY", label: "Laundry Sedang Dikirim Menuju Customer" },
  { status: "RECEIVED_BY_CUSTOMER", label: "Laundry Telah Diterima Customer" },
];

export function formatTrackingDate(value: string) {
  return new Date(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatTrackingDateTime(value: string) {
  return new Date(value).toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatTrackingTime(value: string) {
  return new Date(value).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function getFullPickupAddress(address?: {
  address: string;
  district: string;
  city: string;
  province: string;
  postalCode: string;
}) {
  if (!address) return "Address details unavailable";

  const details = [
    address.address,
    address.district,
    address.city,
    address.province,
    address.postalCode,
  ].filter((value) => value?.trim());

  return details.length ? details.join(", ") : "Address details unavailable";
}
