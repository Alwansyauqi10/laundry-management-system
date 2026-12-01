
import { useState } from "react";
import {
  Bell,
  Package,
  Truck,
  MapPin,

  CheckCircle2,
  ChevronRight,
} from "lucide-react";

const mockRequests = [
  {
    id: "ORD-001",
    customer: "Alwan Syauqi",
    type: "Pickup",
    address: "Jl. Sudirman No. 25, Jakarta",
    requestedAt: "09:15 AM",
    status: "Available",
  },
  {
    id: "ORD-002",
    customer: "Raoul Widjaja",
    type: "Delivery",
    address: "Jl. Thamrin No. 18, Jakarta",
    requestedAt: "09:30 AM",
    status: "Available",
  },
  {
    id: "ORD-003",
    customer: "Tiara Sani",
    type: "Delivery",
    address: "Jl. Kuningan No. 8, Jakarta",
    requestedAt: "10:15 AM",
    status: "Completed",
  },
];

const DriversPage = () => {
  const [activeTab, setActiveTab] = useState("requests");

  const availableRequests = mockRequests.filter(
    (request) => request.status === "Available"
  );

  const completedRequests = mockRequests.filter(
    (request) => request.status === "Completed"
  );

  const pickupRequests = availableRequests.filter(
    (request) => request.type === "Pickup"
  );

  const deliveryRequests = availableRequests.filter(
    (request) => request.type === "Delivery"
  );

  return (
    <div className="space-y-8">

      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Driver Management
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage pickup and delivery requests assigned to you.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
          <Bell size={18} className="text-blue-600" />

          <span className="text-sm font-medium text-blue-700">
            {availableRequests.length} available requests
          </span>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Available Requests
              </p>
              <h3 className="mt-2 text-3xl font-bold">
                {availableRequests.length}
              </h3>
            </div>
            <Package size={24} className="text-orange-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Pickup Requests
              </p>
              <h3 className="mt-2 text-3xl font-bold">
                {pickupRequests.length}
              </h3>
            </div>
            <Package size={24} className="text-purple-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Delivery Requests
              </p>
              <h3 className="mt-2 text-3xl font-bold">
                {deliveryRequests.length}
              </h3>
            </div>
            <Truck size={24} className="text-blue-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Completed Today
              </p>
              <h3 className="mt-2 text-3xl font-bold">
                {completedRequests.length}
              </h3>
            </div>
            <CheckCircle2 size={24} className="text-green-500" />
          </div>
        </div>

      </section>

      {/* Main Content */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto border-b p-5">

          <button
            onClick={() => setActiveTab("requests")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              activeTab === "requests"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Request List
          </button>

          <button
            onClick={() => setActiveTab("active")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              activeTab === "active"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Active Order
          </button>

          <button
            onClick={() => setActiveTab("history")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              activeTab === "history"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            History
          </button>

        </div>

        {/* Request List */}
        {activeTab === "requests" && (
          <div className="overflow-x-auto p-5">

            <table className="w-full min-w-[750px]">

              <thead>
                <tr className="border-b text-left text-xs uppercase text-slate-500">
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3">Requested</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {availableRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-4 py-4 text-sm font-semibold">
                      {request.id}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {request.customer}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          request.type === "Pickup"
                            ? "bg-purple-100 text-purple-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {request.type}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-slate-400" />
                        {request.address}
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {request.requestedAt}
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700">
                        {request.status}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-right">
                      <button className="inline-flex items-center gap-1 text-sm font-medium text-blue-600">
                        View Detail
                        <ChevronRight size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}

        {/* Active Order */}
        {activeTab === "active" && (
          <div className="p-10 text-center">
            <Truck
              size={40}
              className="mx-auto text-slate-300"
            />

            <h3 className="mt-3 font-semibold text-slate-800">
              Active Order
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Your currently assigned pickup or delivery order.
            </p>
          </div>
        )}

        {/* History */}
        {activeTab === "history" && (
          <div className="overflow-x-auto p-5">

            <table className="w-full min-w-[600px]">

              <thead>
                <tr className="border-b text-left text-xs uppercase text-slate-500">
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {completedRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="border-b border-slate-100"
                  >
                    <td className="px-4 py-4 text-sm font-semibold">
                      {request.id}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {request.customer}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {request.type}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {request.address}
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                        Completed
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}

      </section>
    </div>
  );
};

export default DriversPage;
