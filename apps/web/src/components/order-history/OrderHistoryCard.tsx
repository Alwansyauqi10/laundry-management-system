import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { Order } from "@/lib/order.api";

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const statusLabel = (status: Order["status"]) =>
  status
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

const statusStyle = (status: Order["status"]) =>
  status === "RECEIVED_BY_CUSTOMER"
    ? "bg-green-100 text-green-700"
    : "bg-blue-100 text-blue-700";

export default function OrderHistoryCard({ order }: { order: Order }) {
  return (
    <article className="space-y-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-[#102B55]">
            {order.invoiceNumber}
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Created {formatDate(order.createdAt)}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(order.status)}`}
        >
          {statusLabel(order.status)}
        </span>
      </header>
      <div className="space-y-2 text-sm text-gray-600">
        <p>
          <span className="font-medium text-[#102B55]">Pickup schedule:</span>{" "}
          {formatDate(order.pickupScheduleAt)}
        </p>
        <p>
          <span className="font-medium text-[#102B55]">Outlet:</span>{" "}
          {order.outlet?.name ?? "Outlet information unavailable"}
        </p>
        <p>
          <span className="font-medium text-[#102B55]">Address:</span>{" "}
          {order.address?.label ?? "Address information unavailable"}
        </p>
      </div>
      <div className="flex justify-end border-t border-gray-100 pt-4">
        <Button asChild className="bg-[#1557C0] text-white hover:bg-[#1049A5]">
          <Link to={`/orders/${order.id}`}>View Details</Link>
        </Button>
      </div>
    </article>
  );
}
