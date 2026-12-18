import { useState } from "react";
import AssignmentFilters from "@/components/assignment/AssignmentFilters";
import AssignmentForm from "@/components/assignment/AssignmentForm";
import AssignmentTable from "@/components/assignment/AssignmentTable";
import Pagination from "@/components/Pagination";
import {
  useAssignEmployee,
  useEmployees,
  useOutletOptions,
  useUnassignEmployee,
} from "@/hooks/assignment/useAssignments";
import type { AssignData, Employee } from "@/lib/assignment.api";
import type { Outlet } from "@/lib/outlet.api";

export default function AssignmentsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [outletId, setOutletId] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null,
  );

  const employeesQuery = useEmployees({
    page: page,
    search: search,
    role: role,
    outletId: outletId,
  });
  const outletsQuery = useOutletOptions();
  const assignMutation = useAssignEmployee();
  const unassignMutation = useUnassignEmployee();

  let employees: Employee[] = [];
  let outlets: Outlet[] = [];
  let totalPages = 1;
  let total = 0;

  if (employeesQuery.data) {
    employees = employeesQuery.data.data;
    total = employeesQuery.data.meta.total;

    if (employeesQuery.data.meta.totalPages > 0) {
      totalPages = employeesQuery.data.meta.totalPages;
    }
  }

  if (outletsQuery.data) {
    outlets = outletsQuery.data;
  }

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleRoleChange(value: string) {
    setRole(value);
    setPage(1);
  }

  function handleOutletChange(value: string) {
    setOutletId(value);
    setPage(1);
  }

  function closeForm() {
    setSelectedEmployee(null);
  }

  function handleSave(data: AssignData) {
    assignMutation.mutate(data, { onSuccess: closeForm });
  }

  function handleRemove(employee: Employee) {
    if (
      window.confirm(
        "Are you sure you want to remove " +
          employee.name +
          " from the outlet?",
      )
    ) {
      unassignMutation.mutate(employee.id);
    }
  }

  if (selectedEmployee) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-[#102B55]">Assign to Outlet</h1>
        <AssignmentForm
          employee={selectedEmployee}
          outlets={outlets}
          isSaving={assignMutation.isPending}
          onSave={handleSave}
          onCancel={closeForm}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-[#102B55]">
          Employee Assignment
        </h1>
        <p className="mt-1 text-gray-500">{total} employees</p>
      </header>

      <AssignmentFilters
        search={search}
        role={role}
        outletId={outletId}
        outlets={outlets}
        onSearchChange={handleSearchChange}
        onRoleChange={handleRoleChange}
        onOutletChange={handleOutletChange}
      />

      {employeesQuery.isLoading && (
        <p className="text-gray-500">Loading employees...</p>
      )}

      {employeesQuery.isError && (
        <p className="text-red-500">Could not load employees. Try again.</p>
      )}

      {employeesQuery.isSuccess && employees.length === 0 && (
        <div className="rounded-2xl border bg-white p-8 text-center">
          <h2 className="font-semibold text-[#102B55]">No employees found</h2>
          <p className="mt-2 text-sm text-gray-500">
            Try another search or filter, or add employees in User Management.
          </p>
        </div>
      )}

      {employees.length > 0 && (
        <AssignmentTable
          employees={employees}
          isRemoving={unassignMutation.isPending}
          onAssign={setSelectedEmployee}
          onRemove={handleRemove}
        />
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
