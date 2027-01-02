import { CalendarDays, MapPin, UserRound, Phone } from "lucide-react";
import type { Order } from "@/lib/order.api";
import {
  formatTrackingDate,
  formatTrackingTime,
  getFullPickupAddress,
} from "@/utils/order-tracking.utils";

function InvoiceDetails({ order }: { order: Order }) {
  return (
    <div className="mb-5">
      <p className="text-xs text-gray-500">Invoice Number</p>
      <p className="mt-1 break-all font-semibold text-[#1557C0]">
        {order.invoiceNumber}
      </p>
    </div>
  );
}

function PickupAddress({ order }: { order: Order }) {
  return (
    <div className="mb-5 flex gap-3">
      <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#1557C0]" />
      <div>
        <p className="text-sm font-semibold text-[#102B55]">Pickup Address</p>
        <p className="mt-1 text-sm leading-6 text-gray-500">
          {getFullPickupAddress(order.address)}
        </p>
      </div>
    </div>
  );
}

function PickupRecipient({ order }: { order: Order }) {
  const recipient =
    order.pickupRecipientName ||
    order.address?.recipient ||
    "Recipient unavailable";

  return (
    <div className="mb-5 flex gap-3">
      <UserRound className="mt-1 h-5 w-5 shrink-0 text-[#1557C0]" />
      <div>
        <p className="text-sm font-semibold text-[#102B55]">Pickup Recipient</p>
        <p className="mt-1 text-sm text-gray-500">{recipient}</p>
      </div>
    </div>
  );
}

function PickupPhone({ phone }: { phone?: string }) {
  return (
    <div className="mb-5 flex gap-3">
      <Phone className="mt-1 h-5 w-5 shrink-0 text-[#1557C0]" />
      <div>
        <p className="text-sm font-semibold text-[#102B55]">Phone Number</p>
        <p className="mt-1 text-sm text-gray-500">
          {phone || "Phone number unavailable"}
        </p>
      </div>
    </div>
  );
}

function PickupSchedule({ order }: { order: Order }) {
  return (
    <div className="mb-5 flex gap-3">
      <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-[#1557C0]" />
      <div>
        <p className="text-sm font-semibold text-[#102B55]">Pickup Schedule</p>
        <p className="mt-1 text-sm text-gray-500">
          {formatTrackingDate(order.pickupScheduleAt)}
        </p>
        <p className="text-sm text-gray-500">
          {formatTrackingTime(order.pickupScheduleAt)}
        </p>
      </div>
    </div>
  );
}

function SelectedOutlet({ order }: { order: Order }) {
  if (!order.outlet) return null;

  return (
    <div className="mb-4 border-t pt-4">
      <p className="text-xs text-gray-500">Selected Outlet</p>
      <p className="mt-1 text-sm font-semibold text-[#102B55]">
        {order.outlet.name}
      </p>
      <p className="mt-1 text-sm text-gray-500">{order.outlet.address}</p>
    </div>
  );
}

function AdditionalNotes({ notes }: { notes: string | null }) {
  if (!notes) return null;

  return (
    <div className="border-t pt-4">
      <p className="text-xs text-gray-500">Additional Notes</p>
      <p className="mt-1 text-sm text-gray-700">{notes}</p>
    </div>
  );
}

export default function PickupDetailsCard({ order }: { order: Order }) {
  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-bold text-[#102B55]">Pickup Details</h3>
      <InvoiceDetails order={order} />
      <PickupAddress order={order} />
      <PickupRecipient order={order} />
      <PickupPhone phone={order.address?.phone} />
      <PickupSchedule order={order} />
      <SelectedOutlet order={order} />
      <AdditionalNotes notes={order.notes} />
    </section>
  );
}
