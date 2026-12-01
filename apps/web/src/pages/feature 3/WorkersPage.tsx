import { useState } from "react";
import {
  Bell,
  ClipboardList,
  Clock,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

const mockOrders = [
  {
    id: "ORD-001",
    customer: "Alwan Syauqi",
    station: "Washing",
    receivedAt: "09:15 AM",
    status: "Pending",
  },
  {
    id: "ORD-002",
    customer: "Raoul Widjaja",
    station: "Washing",
    receivedAt: "09:30 AM",
    status: "Processing",
  },
  {
    id: "ORD-003",
    customer: "Tiara Sani",
    station: "Washing",
    receivedAt: "10:00 AM",
    status: "Pending",
  },
];

const WorkersPage = () => {
  const [activeTab, setActiveTab] = useState("orders");

  const pendingOrders = mockOrders.filter(
    (order) => order.status === "Pending",
  );

  const processingOrders = mockOrders.filter(
    (order) => order.status === "Processing",
  );

  const completedOrders = mockOrders.filter(
    (order) => order.status === "Completed",
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Worker Management
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage laundry orders assigned to your station.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
          <Bell size={18} className="text-blue-600" />
          <span className="text-sm font-medium text-blue-700">
            {pendingOrders.length} new orders
          </span>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Incoming Orders</p>
              <h3 className="mt-2 text-3xl font-bold">
                {pendingOrders.length}
              </h3>
            </div>
            <ClipboardList size={24} className="text-orange-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Processing</p>
              <h3 className="mt-2 text-3xl font-bold">
                {processingOrders.length}
              </h3>
            </div>
            <Clock size={24} className="text-blue-500" />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Completed Today</p>
              <h3 className="mt-2 text-3xl font-bold">
                {completedOrders.length}
              </h3>
            </div>
            <CheckCircle2 size={24} className="text-green-500" />
          </div>
        </div>
      </section>

      {/* Order Management */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        {/* Tabs */}
        <div className="flex gap-2 border-b p-5">
          <button
            onClick={() => setActiveTab("orders")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              activeTab === "orders"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Order List
          </button>

          <button
            onClick={() => setActiveTab("processing")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              activeTab === "processing"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Processing Order
          </button>

          <button
            onClick={() => setActiveTab("history")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              activeTab === "history"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Job History
          </button>
        </div>

        {/* Order List */}
        {activeTab === "orders" && (
          <div className="overflow-x-auto p-5">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b text-left text-xs uppercase text-slate-500">
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Station</th>
                  <th className="px-4 py-3">Received</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {mockOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-4 py-4 text-sm font-semibold">
                      {order.id}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {order.customer}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {order.station}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {order.receivedAt}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          order.status === "Pending"
                            ? "bg-orange-100 text-orange-700"
                            : order.status === "Processing"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-green-100 text-green-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-right">
                      <button className="inline-flex items-center gap-1 text-sm font-medium text-blue-600">
                        Detail
                        <ChevronRight size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Processing Order */}
        {activeTab === "processing" && (
          <div className="overflow-x-auto p-5">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b text-left text-xs uppercase text-slate-500">
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Station</th>
                  <th className="px-4 py-3">Received</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {processingOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-4 py-4 text-sm font-semibold">
                      {order.id}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {order.customer}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {order.station}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {order.receivedAt}
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Job History */}
        {activeTab === "history" && (
          <div className="p-10 text-center">
            <CheckCircle2 size={36} className="mx-auto text-slate-300" />
            <h3 className="mt-3 font-semibold text-slate-800">Job History</h3>
            <p className="mt-1 text-sm text-slate-500">
              View your completed laundry orders.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default WorkersPage;
