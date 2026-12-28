import { Button } from "@/components/ui/button";
import type { AdminOrder } from "@/lib/admin-order.api";
import {
  formatDateTime,
  formatOrderStatus,
  isWaitingForCustomer,
} from "@/lib/admin-order.format";

interface AdminOrderTableProps {
  orders: AdminOrder[];
  showOutletColumn: boolean;
  onTrack: (order: AdminOrder) => void;
}

function getHandledBy(order: AdminOrder) {
  if (order.steps.length === 0) {
    return "-";
  }

  return order.steps[order.steps.length - 1].employeeName;
}

function getProcessDate(order: AdminOrder) {
  if (order.steps.length === 0) {
    return formatDateTime(order.createdAt);
  }

  return formatDateTime(order.steps[order.steps.length - 1].startedAt);
}

export default function AdminOrderTable({
  orders,
  showOutletColumn,
  onTrack,
}: AdminOrderTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border bg-white">
      <table className="w-full min-w-[860px] text-left text-sm">
        <thead className="border-b bg-slate-50 text-slate-500">
          <tr>
            <th className="px-4 py-3 font-medium">Invoice</th>
            <th className="px-4 py-3 font-medium">Customer</th>
            {showOutletColumn && (
              <th className="px-4 py-3 font-medium">Outlet</th>
            )}
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Handled by</th>
            <th className="px-4 py-3 font-medium">Process date</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(function (order) {
            return (
              <tr key={order.id} className="border-b last:border-b-0">
                <td className="px-4 py-3 font-medium whitespace-nowrap text-[#102B55]">
                  {order.invoiceNumber}
                </td>
                <td className="px-4 py-3">{order.customerName}</td>
                {showOutletColumn && (
                  <td className="px-4 py-3 text-slate-600">
                    {order.outlet.name}
                  </td>
                )}
                <td className="px-4 py-3">
                  <p>{formatOrderStatus(order)}</p>
                  {isWaitingForCustomer(order) && (
                    <p className="text-xs text-amber-700">
                      Waiting for customer confirmation
                    </p>
                  )}
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {getHandledBy(order)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                  {getProcessDate(order)}
                </td>
                <td className="px-4 py-3 text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={function () {
                      onTrack(order);
                    }}
                  >
                    Track
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
