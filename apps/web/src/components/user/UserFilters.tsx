import { Input } from "@/components/ui/input";

interface UserFiltersProps {
  search: string;
  role: string;
  sort: string;
  onSearchChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

const selectClassName =
  "h-9 rounded-3xl border border-transparent bg-input/50 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

export default function UserFilters({
  search,
  role,
  sort,
  onSearchChange,
  onRoleChange,
  onSortChange,
}: UserFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Input
        placeholder="Search by name or email"
        aria-label="Search users"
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
        <option value="SUPER_ADMIN">Super Admin</option>
        <option value="OUTLET_ADMIN">Outlet Admin</option>
        <option value="WORKER">Worker</option>
        <option value="DRIVER">Driver</option>
        <option value="CUSTOMER">Customer</option>
      </select>

      <select
        aria-label="Sort users"
        className={selectClassName}
        value={sort}
        onChange={function (event) {
          onSortChange(event.target.value);
        }}
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="name-asc">Name A to Z</option>
        <option value="name-desc">Name Z to A</option>
      </select>
    </div>
  );
}
