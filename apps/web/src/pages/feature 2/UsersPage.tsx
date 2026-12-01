import { useState } from "react";
import Pagination from "@/components/Pagination";
import { Button } from "@/components/ui/button";
import UserFilters from "@/components/user/UserFilters";
import UserForm from "@/components/user/UserForm";
import UserTable from "@/components/user/UserTable";
import {
  useCreateEmployee,
  useDeleteEmployee,
  useUpdateEmployee,
  useUsers,
} from "@/hooks/user/useUsers";
import type { EmployeeData, User } from "@/lib/feature 2/user.api";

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

export default function UsersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [sort, setSort] = useState("newest");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const sortParams = getSortParams(sort);
  const usersQuery = useUsers({
    page: page,
    search: search,
    role: role,
    sortBy: sortParams.sortBy,
    sortOrder: sortParams.sortOrder,
  });
  const createMutation = useCreateEmployee();
  const updateMutation = useUpdateEmployee();
  const deleteMutation = useDeleteEmployee();

  let users: User[] = [];
  let totalPages = 1;
  let total = 0;

  if (usersQuery.data) {
    users = usersQuery.data.data;
    total = usersQuery.data.meta.total;

    if (usersQuery.data.meta.totalPages > 0) {
      totalPages = usersQuery.data.meta.totalPages;
    }
  }

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleRoleChange(value: string) {
    setRole(value);
    setPage(1);
  }

  function handleSortChange(value: string) {
    setSort(value);
    setPage(1);
  }

  function openCreateForm() {
    setSelectedUser(null);
    setIsFormOpen(true);
  }

  function openEditForm(user: User) {
    setSelectedUser(user);
    setIsFormOpen(true);
  }

  function closeForm() {
    setSelectedUser(null);
    setIsFormOpen(false);
  }

  function handleSave(data: EmployeeData) {
    if (selectedUser) {
      updateMutation.mutate(
        { id: selectedUser.id, data: data },
        { onSuccess: closeForm },
      );
      return;
    }

    createMutation.mutate(data, { onSuccess: closeForm });
  }

  function handleDelete(user: User) {
    if (window.confirm("Are you sure you want to delete " + user.name + "?")) {
      deleteMutation.mutate(user.id);
    }
  }

  if (isFormOpen) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-[#102B55]">
          {selectedUser ? "Edit Employee" : "Add Employee"}
        </h1>
        <UserForm
          user={selectedUser}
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
          <h1 className="text-3xl font-bold text-[#102B55]">Users</h1>
          <p className="mt-1 text-gray-500">{total} registered users</p>
        </div>
        <Button
          className="bg-[#1557C0] hover:bg-[#1049A5]"
          onClick={openCreateForm}
        >
          + Add Employee
        </Button>
      </header>

      <UserFilters
        search={search}
        role={role}
        sort={sort}
        onSearchChange={handleSearchChange}
        onRoleChange={handleRoleChange}
        onSortChange={handleSortChange}
      />

      {usersQuery.isLoading && (
        <p className="text-gray-500">Loading users...</p>
      )}

      {usersQuery.isError && (
        <p className="text-red-500">Could not load users. Try again.</p>
      )}

      {usersQuery.isSuccess && users.length === 0 && (
        <div className="rounded-2xl border bg-white p-8 text-center">
          <h2 className="font-semibold text-[#102B55]">No users found</h2>
          <p className="mt-2 text-sm text-gray-500">
            Try another search or filter.
          </p>
        </div>
      )}

      {users.length > 0 && (
        <UserTable
          users={users}
          isDeleting={deleteMutation.isPending}
          onEdit={openEditForm}
          onDelete={handleDelete}
        />
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
