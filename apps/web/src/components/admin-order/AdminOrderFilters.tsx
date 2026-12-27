import { Input } from "@/components/ui/input";
import type { Outlet } from "@/lib/outlet.api";

interface AdminOrderFiltersProps {
  search: string;
  outletId: string;
  status: string;
  date: string;
  outlets: Outlet[];
  showOutletFilter: boolean;
  onSearchChange: (value: string) => void;
  onOutletChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onDateChange: (value: string) => void;
}

const selectClassName =
  "h-9 max-w-full rounded-3xl border border-transparent bg-input/50 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

export default function AdminOrderFilters({
  search,
  outletId,
  status,
  outlets,
  date,
  showOutletFilter,
  onSearchChange,
  onOutletChange,
  onStatusChange,
  onDateChange,
}: AdminOrderFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Input
        placeholder="Search invoice, customer or employee"
        aria-label="Search orders"
        value={search}
        onChange={function (event) {
          onSearchChange(event.target.value);
        }}
        className="w-full sm:max-w-xs"
      />

      {showOutletFilter && (
        <select
          aria-label="Filter by outlet"
          className={selectClassName}
          value={outletId}
          onChange={function (event) {
            onOutletChange(event.target.value);
          }}
        >
          <option value="">All outlets</option>
          {outlets.map(function (outlet) {
            return (
              <option key={outlet.id} value={outlet.id}>
                {outlet.name}
              </option>
            );
          })}
        </select>
      )}

      <select
        aria-label="Filter by status"
        className={selectClassName}
        value={status}
        onChange={function (event) {
          onStatusChange(event.target.value);
        }}
      >
        <option value="">All statuses</option>
        <option value="WAITING_FOR_PICKUP">Waiting for pickup</option>
        <option value="ON_THE_WAY_TO_OUTLET">On the way to outlet</option>
        <option value="ARRIVED_AT_OUTLET">Arrived at outlet</option>
        <option value="WASHING">Washing</option>
        <option value="IRONING">Ironing</option>
        <option value="PACKING">Packing</option>
        <option value="WAITING_FOR_PAYMENT">Waiting for payment</option>
        <option value="READY_FOR_DELIVERY">Ready for delivery</option>
        <option value="ON_DELIVERY">On delivery</option>
        <option value="RECEIVED_BY_CUSTOMER">Received by customer</option>
      </select>

      <Input
        type="date"
        aria-label="Filter by process date"
        value={date}
        onChange={function (event) {
          onDateChange(event.target.value);
        }}
        className="w-auto"
      />
    </div>
  );
}
