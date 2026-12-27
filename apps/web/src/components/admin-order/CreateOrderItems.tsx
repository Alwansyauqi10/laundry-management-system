import { Input } from "@/components/ui/input";
import type { LaundryItem } from "@/lib/laundry-item.api";

interface CreateOrderItemsProps {
  laundryItems: LaundryItem[];
  quantities: Record<string, number>;
  onQuantityChange: (laundryItemId: string, quantity: number) => void;
}

function getInputValue(quantity: number | undefined) {
  if (!quantity) {
    return "";
  }

  return String(quantity);
}

export default function CreateOrderItems({
  laundryItems,
  quantities,
  onQuantityChange,
}: CreateOrderItemsProps) {
  if (laundryItems.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        No laundry items yet. Ask the super admin to add them first.
      </p>
    );
  }

  return (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {laundryItems.map(function (laundryItem) {
        const inputId = "quantity-" + laundryItem.id;

        return (
          <li
            key={laundryItem.id}
            className="flex items-center justify-between gap-3 border-b py-3"
          >
            <label htmlFor={inputId} className="text-sm text-[#102B55]">
              {laundryItem.name}
            </label>
            <div className="flex items-center gap-2">
              <Input
                id={inputId}
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                placeholder="0"
                value={getInputValue(quantities[laundryItem.id])}
                onChange={function (event) {
                  const quantity = Math.floor(Number(event.target.value));

                  if (Number.isNaN(quantity) || quantity < 0) {
                    onQuantityChange(laundryItem.id, 0);
                    return;
                  }

                  onQuantityChange(laundryItem.id, quantity);
                }}
                className="w-20 text-right"
              />
              <span className="text-sm text-gray-500">pcs</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
