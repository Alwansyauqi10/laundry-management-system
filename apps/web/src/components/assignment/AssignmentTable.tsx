import { Button } from "@/components/ui/button";
import type { Employee } from "@/lib/assignment.api";

interface AssignmentTableProps {
  employees: Employee[];
  isRemoving: boolean;
  onAssign: (employee: Employee) => void;
  onRemove: (employee: Employee) => void;
}

function formatRole(role: string) {
  if (role === "OUTLET_ADMIN") {
    return "Outlet Admin";
  }

  if (role === "WORKER") {
    return "Worker";
  }

  return "Driver";
}

export default function AssignmentTable({
  employees,
  isRemoving,
  onAssign,
  onRemove,
}: AssignmentTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border bg-white">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b bg-slate-50 text-slate-500">
          <tr>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Email</th>
            <th className="px-4 py-3 font-medium">Role</th>
            <th className="px-4 py-3 font-medium">Outlet</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(function (employee) {
            return (
              <tr key={employee.id} className="border-b last:border-b-0">
                <td className="px-4 py-3 font-medium text-[#102B55]">
                  {employee.name}
                </td>
                <td className="px-4 py-3 text-slate-600">{employee.email}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {formatRole(employee.role)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {employee.outlet ? (
                    employee.outlet.name
                  ) : (
                    <span className="text-amber-700">Not assigned</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={function () {
                        onAssign(employee);
                      }}
                    >
                      {employee.outlet ? "Change" : "Assign"}
                    </Button>
                    {employee.outlet && (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isRemoving}
                        className="text-red-600 hover:text-red-700"
                        onClick={function () {
                          onRemove(employee);
                        }}
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
