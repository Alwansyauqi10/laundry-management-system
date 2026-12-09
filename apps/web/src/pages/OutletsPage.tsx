import { useState } from "react";
import OutletFilters from "@/components/outlet/OutletFilters";
import OutletForm from "@/components/outlet/OutletForm";
import OutletTable from "@/components/outlet/OutletTable";
import Pagination from "@/components/Pagination";
import { Button } from "@/components/ui/button";
import {
  useCreateOutlet,
  useDeleteOutlet,
  useOutlets,
  useUpdateOutlet,
} from "@/hooks/outlet/useOutlets";
import type { Outlet, OutletData } from "@/lib/outlet.api";

function getSortParams(sort: string) {
  if (sort === "oldest") {
    return { sortBy: "createdAt", sortOrder: "asc" };
  }

  if (sort === "name-asc") {
    return { sortBy: "name", sortOrder: "asc" };
  }

  if (sort === "name-desc") {
    return { sortBy: "name", sortOrder: "desc" };
  }

  return { sortBy: "createdAt", sortOrder: "desc" };
}

export default function OutletsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet | null>(null);

  const sortParams = getSortParams(sort);
  const outletsQuery = useOutlets({
    page: page,
    search: search,
    sortBy: sortParams.sortBy,
    sortOrder: sortParams.sortOrder,
  });
  const createMutation = useCreateOutlet();
  const updateMutation = useUpdateOutlet();
  const deleteMutation = useDeleteOutlet();

  let outlets: Outlet[] = [];
  let totalPages = 1;
  let total = 0;

  if (outletsQuery.data) {
    outlets = outletsQuery.data.data;
    total = outletsQuery.data.meta.total;

    if (outletsQuery.data.meta.totalPages > 0) {
      totalPages = outletsQuery.data.meta.totalPages;
    }
  }

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleSortChange(value: string) {
    setSort(value);
    setPage(1);
  }

  function openCreateForm() {
    setSelectedOutlet(null);
    setIsFormOpen(true);
  }

  function openEditForm(outlet: Outlet) {
    setSelectedOutlet(outlet);
    setIsFormOpen(true);
  }

  function closeForm() {
    setSelectedOutlet(null);
    setIsFormOpen(false);
  }

  function handleSave(data: OutletData) {
    if (selectedOutlet) {
      updateMutation.mutate(
        { id: selectedOutlet.id, data: data },
        { onSuccess: closeForm },
      );
      return;
    }

    createMutation.mutate(data, { onSuccess: closeForm });
  }

  function handleDelete(outlet: Outlet) {
    if (
      window.confirm("Are you sure you want to delete " + outlet.name + "?")
    ) {
      deleteMutation.mutate(outlet.id);
    }
  }

  if (isFormOpen) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-[#102B55]">
          {selectedOutlet ? "Edit Outlet" : "Add Outlet"}
        </h1>
        <OutletForm
          outlet={selectedOutlet}
          isSaving={createMutation.isPending || updateMutation.isPending}
          onSave={handleSave}
          onCancel={closeForm}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#102B55]">Outlets</h1>
          <p className="mt-1 text-gray-500">{total} registered outlets</p>
        </div>
        <Button
          className="bg-[#1557C0] hover:bg-[#1049A5]"
          onClick={openCreateForm}
        >
          + Add Outlet
        </Button>
      </header>

      <OutletFilters
        search={search}
        sort={sort}
        onSearchChange={handleSearchChange}
        onSortChange={handleSortChange}
      />

      {outletsQuery.isLoading && (
        <p className="text-gray-500">Loading outlets...</p>
      )}

      {outletsQuery.isError && (
        <p className="text-red-500">Could not load outlets. Try again.</p>
      )}

      {outletsQuery.isSuccess && outlets.length === 0 && (
        <div className="rounded-2xl border bg-white p-8 text-center">
          <h2 className="font-semibold text-[#102B55]">No outlets found</h2>
          <p className="mt-2 text-sm text-gray-500">
            Try another search or add a new outlet.
          </p>
        </div>
      )}

      {outlets.length > 0 && (
        <OutletTable
          outlets={outlets}
          isDeleting={deleteMutation.isPending}
          onEdit={openEditForm}
          onDelete={handleDelete}
        />
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
