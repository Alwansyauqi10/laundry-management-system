import { useState } from "react";
import LaundryItemFilters from "@/components/laundry-item/LaundryItemFilters";
import LaundryItemForm from "@/components/laundry-item/LaundryItemForm";
import LaundryItemTable from "@/components/laundry-item/LaundryItemTable";
import Pagination from "@/components/Pagination";
import { Button } from "@/components/ui/button";
import {
  useCreateLaundryItem,
  useDeleteLaundryItem,
  useLaundryItems,
  useUpdateLaundryItem,
} from "@/hooks/laundry-item/useLaundryItems";
import type { LaundryItem, LaundryItemData } from "@/lib/laundry-item.api";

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

export default function LaundryItemsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<LaundryItem | null>(null);

  const sortParams = getSortParams(sort);
  const laundryItemsQuery = useLaundryItems({
    page: page,
    search: search,
    sortBy: sortParams.sortBy,
    sortOrder: sortParams.sortOrder,
  });
  const createMutation = useCreateLaundryItem();
  const updateMutation = useUpdateLaundryItem();
  const deleteMutation = useDeleteLaundryItem();

  let laundryItems: LaundryItem[] = [];
  let totalPages = 1;
  let total = 0;

  if (laundryItemsQuery.data) {
    laundryItems = laundryItemsQuery.data.data;
    total = laundryItemsQuery.data.meta.total;

    if (laundryItemsQuery.data.meta.totalPages > 0) {
      totalPages = laundryItemsQuery.data.meta.totalPages;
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
    setSelectedItem(null);
    setIsFormOpen(true);
  }

  function openEditForm(laundryItem: LaundryItem) {
    setSelectedItem(laundryItem);
    setIsFormOpen(true);
  }

  function closeForm() {
    setSelectedItem(null);
    setIsFormOpen(false);
  }

  function handleSave(data: LaundryItemData) {
    if (selectedItem) {
      updateMutation.mutate(
        { id: selectedItem.id, data: data },
        { onSuccess: closeForm },
      );
      return;
    }

    createMutation.mutate(data, { onSuccess: closeForm });
  }

  function handleDelete(laundryItem: LaundryItem) {
    if (
      window.confirm(
        "Are you sure you want to delete " + laundryItem.name + "?",
      )
    ) {
      deleteMutation.mutate(laundryItem.id);
    }
  }

  if (isFormOpen) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-[#102B55]">
          {selectedItem ? "Edit Laundry Item" : "Add Laundry Item"}
        </h1>
        <LaundryItemForm
          laundryItem={selectedItem}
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
          <h1 className="text-3xl font-bold text-[#102B55]">Laundry Items</h1>
          <p className="mt-1 text-gray-500">{total} registered items</p>
        </div>
        <Button
          className="bg-[#1557C0] hover:bg-[#1049A5]"
          onClick={openCreateForm}
        >
          + Add Item
        </Button>
      </header>

      <LaundryItemFilters
        search={search}
        sort={sort}
        onSearchChange={handleSearchChange}
        onSortChange={handleSortChange}
      />

      {laundryItemsQuery.isLoading && (
        <p className="text-gray-500">Loading laundry items...</p>
      )}

      {laundryItemsQuery.isError && (
        <p className="text-red-500">Could not load laundry items. Try again.</p>
      )}

      {laundryItemsQuery.isSuccess && laundryItems.length === 0 && (
        <div className="rounded-2xl border bg-white p-8 text-center">
          <h2 className="font-semibold text-[#102B55]">
            No laundry items found
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Try another search or add a new item.
          </p>
        </div>
      )}

      {laundryItems.length > 0 && (
        <LaundryItemTable
          laundryItems={laundryItems}
          isDeleting={deleteMutation.isPending}
          onEdit={openEditForm}
          onDelete={handleDelete}
        />
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
