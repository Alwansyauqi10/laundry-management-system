import { Link } from "react-router-dom";

export default function TrackingHeader() {
  return (
    <>
      <Link
        to="/orders"
        className="text-sm font-medium text-[#1557C0] hover:underline"
      >
        ← Back to Orders
      </Link>

      <header className="mb-8 mt-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#1557C0]">
          Order Tracking
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#102B55]">
          Track Your Pickup
        </h1>
        <p className="mt-2 text-gray-500">
          Follow your laundry pickup and order progress.
        </p>
      </header>
    </>
  );
}
