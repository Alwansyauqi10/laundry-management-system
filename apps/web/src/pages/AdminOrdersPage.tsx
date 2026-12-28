import { useState } from "react";
import AdminOrderFilters from "@/components/admin-order/AdminOrderFilters";
import AdminOrderTable from "@/components/admin-order/AdminOrderTable";
import AdminOrderTracking from "@/components/admin-order/AdminOrderTracking";
import Pagination from "@/components/Pagination";
import { useOutletOptions } from "@/hooks/assignment/useAssignments";
import useCurrentUser from "@/hooks/auth/useCurrentUser";
import { useAdminOrders } from "@/hooks/order/useAdminOrders";
import type { AdminOrder } from "@/lib/admin-order.api";
import type { Outlet } from "@/lib/outlet.api";

export default function AdminOrdersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [outletId, setOutletId] = useState("");
  const [status, setStatus] = useState("");
  const [date, setDate] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);

  const currentUserQuery = useCurrentUser();
  const outletsQuery = useOutletOptions();
  const ordersQuery = useAdminOrders({
    page: page,
    search: search,
    outletId: outletId,
    status: status,
    date: date,
  });

  let isSuperAdmin = false;
  let description = "Orders from your outlet";
  let orders: AdminOrder[] = [];
  let outlets: Outlet[] = [];
  let totalPages = 1;
  let total = 0;

  if (currentUserQuery.data && currentUserQuery.data.role === "SUPER_ADMIN") {
    isSuperAdmin = true;
    description = "Orders from all outlets";
  }

  if (outletsQuery.data) {
    outlets = outletsQuery.data;
  }

  if (ordersQuery.data) {
    orders = ordersQuery.data.data;
    total = ordersQuery.data.meta.total;

    if (ordersQuery.data.meta.totalPages > 0) {
      totalPages = ordersQuery.data.meta.totalPages;
    }
  }

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleOutletChange(value: string) {
    setOutletId(value);
    setPage(1);
  }

  function handleStatusChange(value: string) {
    setStatus(value);
    setPage(1);
  }

  function handleDateChange(value: string) {
    setDate(value);
    setPage(1);
  }

  function closeTracking() {
    setSelectedOrder(null);
  }

  if (selectedOrder) {
    return (
      <div className="space-y-6">
        <header>
          <h1 className="text-3xl font-bold text-[#102B55]">
            Order Tracking
          </h1>
          <p className="mt-1 text-gray-500">{selectedOrder.invoiceNumber}</p>
        </header>
        <AdminOrderTracking order={selectedOrder} onBack={closeTracking} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-[#102B55]">Orders</h1>
        <p className="mt-1 text-gray-500">
          {description} ({total} orders)
        </p>
      </header>

      <AdminOrderFilters
        search={search}
        outletId={outletId}
        status={status}
        date={date}
        outlets={outlets}
        showOutletFilter={isSuperAdmin}
        onSearchChange={handleSearchChange}
        onOutletChange={handleOutletChange}
        onStatusChange={handleStatusChange}
        onDateChange={handleDateChange}
      />

      {ordersQuery.isLoading && (
        <p className="text-gray-500">Loading orders...</p>
      )}

      {ordersQuery.isError && (
        <p className="text-red-500">Could not load orders. Try again.</p>
      )}

      {ordersQuery.isSuccess && orders.length === 0 && (
        <div className="rounded-2xl border bg-white p-8 text-center">
          <h2 className="font-semibold text-[#102B55]">No orders found</h2>
          <p className="mt-2 text-sm text-gray-500">
            Try another search or filter. Orders appear here after customers
            request a pickup.
          </p>
        </div>
      )}

      {orders.length > 0 && (
        <AdminOrderTable
          orders={orders}
          showOutletColumn={isSuperAdmin}
          onTrack={setSelectedOrder}
        />
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
