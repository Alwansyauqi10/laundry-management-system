import { Button } from "@/components/ui/button";
import type { AdminOrder } from "@/lib/admin-order.api";
import {
  formatDateTime,
  formatOrderStatus,
  formatStep,
  isWaitingForCustomer,
} from "@/lib/admin-order.format";

interface AdminOrderTrackingProps {
  order: AdminOrder;
  onBack: () => void;
}

export default function AdminOrderTracking({
  order,
  onBack,
}: AdminOrderTrackingProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border bg-white p-6">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-gray-500">Customer</dt>
            <dd className="font-medium text-[#102B55]">{order.customerName}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Outlet</dt>
            <dd className="font-medium text-[#102B55]">{order.outlet.name}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Status</dt>
            <dd className="font-medium text-[#102B55]">
              {formatOrderStatus(order)}
            </dd>
            {isWaitingForCustomer(order) && (
              <dd className="text-sm text-amber-700">
                Waiting for customer confirmation
              </dd>
            )}
          </div>
          <div>
            <dt className="text-sm text-gray-500">Order date</dt>
            <dd className="font-medium text-[#102B55]">
              {formatDateTime(order.createdAt)}
            </dd>
          </div>
        </dl>
      </div>

      {order.steps.length === 0 && (
        <div className="rounded-2xl border bg-white p-8 text-center">
          <h2 className="font-semibold text-[#102B55]">No process yet</h2>
          <p className="mt-2 text-sm text-gray-500">
            This order has not been picked up by a driver.
          </p>
        </div>
      )}

      {order.steps.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Step</th>
                <th className="px-4 py-3 font-medium">Employee</th>
                <th className="px-4 py-3 font-medium">Started</th>
                <th className="px-4 py-3 font-medium">Finished</th>
              </tr>
            </thead>
            <tbody>
              {order.steps.map(function (step) {
                return (
                  <tr key={step.step} className="border-b last:border-b-0">
                    <td className="px-4 py-3 font-medium text-[#102B55]">
                      {formatStep(step.step)}
                    </td>
                    <td className="px-4 py-3">{step.employeeName}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                      {formatDateTime(step.startedAt)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                      {step.completedAt
                        ? formatDateTime(step.completedAt)
                        : "In progress"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex justify-end">
        <Button type="button" variant="outline" onClick={onBack}>
          Back to orders
        </Button>
      </div>
    </div>
  );
}
