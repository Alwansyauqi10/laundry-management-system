import { Button } from "@/components/ui/button";
import type { User } from "@/lib/feature 2/user.api";

interface UserTableProps {
  users: User[];
  isDeleting: boolean;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

function formatRole(role: string) {
  if (role === "SUPER_ADMIN") {
    return "Super Admin";
  }

  if (role === "OUTLET_ADMIN") {
    return "Outlet Admin";
  }

  if (role === "WORKER") {
    return "Worker";
  }

  if (role === "DRIVER") {
    return "Driver";
  }

  return "Customer";
}

function isEmployee(user: User) {
  return (
    user.role === "OUTLET_ADMIN" ||
    user.role === "WORKER" ||
    user.role === "DRIVER"
  );
}

export default function UserTable({
  users,
  isDeleting,
  onEdit,
  onDelete,
}: UserTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-slate-50 text-slate-500">
          <tr>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Email</th>
            <th className="px-4 py-3 font-medium">Phone</th>
            <th className="px-4 py-3 font-medium">Role</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(function (user) {
            return (
              <tr key={user.id} className="border-b last:border-b-0">
                <td className="px-4 py-3 font-medium text-[#102B55]">
                  {user.name}
                </td>
                <td className="px-4 py-3 text-slate-600">{user.email}</td>
                <td className="px-4 py-3 text-slate-600">
                  {user.phone ? user.phone : "-"}
                </td>
                <td className="px-4 py-3">{formatRole(user.role)}</td>
                <td className="px-4 py-3">
                  {user.isVerified ? (
                    <span className="text-emerald-700">Verified</span>
                  ) : (
                    <span className="text-amber-700">Not verified</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {isEmployee(user) ? (
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={function () {
                          onEdit(user);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isDeleting}
                        className="text-red-600 hover:text-red-700"
                        onClick={function () {
                          onDelete(user);
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  ) : (
                    <p className="text-right text-xs text-slate-400">
                      View only
                    </p>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
