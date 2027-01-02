import { useState } from "react";
import { useOrders } from "@/hooks/order/useOrders";
import type { Order } from "@/lib/order.api";
import OrderHistoryCard from "@/components/order-history/OrderHistoryCard";
import OrderHistoryPagination from "@/components/order-history/OrderHistoryPagination";

const ORDERS_PER_PAGE = 5;

function OrderHistoryHeader({ count }: { count: number }) {
  return (
    <header>
      <h1 className="text-2xl font-bold text-[#102B55] md:text-3xl">
        Order History
      </h1>
      <p className="mt-1 text-sm text-gray-500">
        View and track your laundry orders.
      </p>
      <p className="mt-3 text-sm text-gray-600">Total orders: {count}</p>
    </header>
  );
}

function OrderHistoryEmpty() {
  return (
    <div className="flex min-h-64 items-center justify-center rounded-2xl border bg-white p-8 text-center shadow-sm">
      <div>
        <h2 className="font-semibold text-[#102B55]">No orders yet</h2>
        <p className="mt-2 text-sm text-gray-500">
          Your pickup requests will appear here.
        </p>
      </div>
    </div>
  );
}

function OrderHistoryList({ orders }: { orders: Order[] }) {
  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderHistoryCard key={order.id} order={order} />
      ))}
    </div>
  );
}

function OrderHistoryContent({ orders }: { orders: Order[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(orders.length / ORDERS_PER_PAGE);
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * ORDERS_PER_PAGE;
  const visibleOrders = orders.slice(start, start + ORDERS_PER_PAGE);

  return (
    <div className="space-y-5">
      <OrderHistoryList orders={visibleOrders} />
      <OrderHistoryPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setPage}
      />
      {totalPages > 1 && (
        <p className="text-center text-xs text-gray-500">
          Page {currentPage} of {totalPages}
        </p>
      )}
    </div>
  );
}

export default function OrderHistoryPage() {
  const { data: orders = [], isLoading, isError } = useOrders();

  return (
    <div className="space-y-6">
      <OrderHistoryHeader count={orders.length} />
      {isLoading && (
        <p className="text-sm text-gray-500">Loading order history...</p>
      )}
      {isError && (
        <p className="text-sm text-red-500">
          Unable to load your orders. Please try again.
        </p>
      )}
      {!isLoading &&
        !isError &&
        (orders.length ? (
          <OrderHistoryContent orders={orders} />
        ) : (
          <OrderHistoryEmpty />
        ))}
    </div>
  );
}
