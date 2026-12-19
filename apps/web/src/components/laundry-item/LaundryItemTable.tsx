import { Button } from "@/components/ui/button";
import type { LaundryItem } from "@/lib/laundry-item.api";

interface LaundryItemTableProps {
  laundryItems: LaundryItem[];
  isDeleting: boolean;
  onEdit: (laundryItem: LaundryItem) => void;
  onDelete: (laundryItem: LaundryItem) => void;
}

export default function LaundryItemTable({
  laundryItems,
  isDeleting,
  onEdit,
  onDelete,
}: LaundryItemTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-slate-50 text-slate-500">
          <tr>
            <th className="px-4 py-3 font-medium">Code</th>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {laundryItems.map(function (laundryItem) {
            return (
              <tr key={laundryItem.id} className="border-b last:border-b-0">
                <td className="px-4 py-3 font-medium text-[#102B55]">
                  {laundryItem.code}
                </td>
                <td className="px-4 py-3">{laundryItem.name}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={function () {
                        onEdit(laundryItem);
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
                        onDelete(laundryItem);
                      }}
                    >
                      Delete
                    </Button>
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
