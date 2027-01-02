import { Link } from "react-router-dom";

export default function TrackingError() {
  return (
    <div>
      <h1 className="text-xl font-bold text-[#102B55]">Unable to load order</h1>
      <p className="mt-2 text-sm text-gray-500">
        The order could not be found or you do not have permission to view it.
      </p>
      <Link
        to="/orders"
        className="mt-4 inline-block text-sm font-medium text-[#1557C0] hover:underline"
      >
        ← Back to Orders
      </Link>
    </div>
  );
}
