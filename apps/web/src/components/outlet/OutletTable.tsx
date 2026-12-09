import { Button } from "@/components/ui/button";
import type { Outlet } from "@/lib/outlet.api";

interface OutletTableProps {
  outlets: Outlet[];
  isDeleting: boolean;
  onEdit: (outlet: Outlet) => void;
  onDelete: (outlet: Outlet) => void;
}

function formatPrice(price: number) {
  return "Rp " + price.toLocaleString("id-ID");
}

export default function OutletTable({
  outlets,
  isDeleting,
  onEdit,
  onDelete,
}: OutletTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border bg-white">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="border-b bg-slate-50 text-slate-500">
          <tr>
            <th className="px-4 py-3 font-medium">Code</th>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Address</th>
            <th className="px-4 py-3 font-medium">Phone</th>
            <th className="px-4 py-3 font-medium">Price per kg</th>
            <th className="px-4 py-3 font-medium">Radius</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {outlets.map(function (outlet) {
            return (
              <tr key={outlet.id} className="border-b last:border-b-0">
                <td className="px-4 py-3 font-medium text-[#102B55]">
                  {outlet.code}
                </td>
                <td className="px-4 py-3">{outlet.name}</td>
                <td className="px-4 py-3 text-slate-600">{outlet.address}</td>
                <td className="px-4 py-3 text-slate-600">
                  {outlet.phone ? outlet.phone : "-"}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {formatPrice(outlet.pricePerKg)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {outlet.serviceRadiusKm} km
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={function () {
                        onEdit(outlet);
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
                        onDelete(outlet);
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
