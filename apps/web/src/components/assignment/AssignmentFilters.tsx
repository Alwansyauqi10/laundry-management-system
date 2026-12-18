import { Input } from "@/components/ui/input";
import type { Outlet } from "@/lib/outlet.api";

interface AssignmentFiltersProps {
  search: string;
  role: string;
  outletId: string;
  outlets: Outlet[];
  onSearchChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onOutletChange: (value: string) => void;
}

const selectClassName =
  "h-9 max-w-full rounded-3xl border border-transparent bg-input/50 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

export default function AssignmentFilters({
  search,
  role,
  outletId,
  outlets,
  onSearchChange,
  onRoleChange,
  onOutletChange,
}: AssignmentFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Input
        placeholder="Search by name or email"
        aria-label="Search employees"
        value={search}
        onChange={function (event) {
          onSearchChange(event.target.value);
        }}
        className="w-full sm:max-w-xs"
      />

      <select
        aria-label="Filter by role"
        className={selectClassName}
        value={role}
        onChange={function (event) {
          onRoleChange(event.target.value);
        }}
      >
        <option value="">All roles</option>
        <option value="OUTLET_ADMIN">Outlet Admin</option>
        <option value="WORKER">Worker</option>
        <option value="DRIVER">Driver</option>
      </select>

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
    </div>
  );
}
