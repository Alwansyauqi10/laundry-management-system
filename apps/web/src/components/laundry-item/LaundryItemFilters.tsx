import { Input } from "@/components/ui/input";

interface LaundryItemFiltersProps {
  search: string;
  sort: string;
  onSearchChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

const selectClassName =
  "h-9 rounded-3xl border border-transparent bg-input/50 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

export default function LaundryItemFilters({
  search,
  sort,
  onSearchChange,
  onSortChange,
}: LaundryItemFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Input
        placeholder="Search by name or code"
        aria-label="Search laundry items"
        value={search}
        onChange={function (event) {
          onSearchChange(event.target.value);
        }}
        className="w-full sm:max-w-xs"
      />

      <select
        aria-label="Sort laundry items"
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
