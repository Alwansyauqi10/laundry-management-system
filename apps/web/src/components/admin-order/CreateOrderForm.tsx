import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import CreateOrderItems from "@/components/admin-order/CreateOrderItems";
import FieldError from "@/components/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type {
  CreateOrderData,
  CreateOrderItem,
  PickupRequest,
} from "@/lib/create-order.api";
import type { LaundryItem } from "@/lib/laundry-item.api";
import {
  createOrderSchema,
  type CreateOrderSchema,
} from "@/Schema/create-order";

interface CreateOrderFormProps {
  pickupRequests: PickupRequest[];
  laundryItems: LaundryItem[];
  isSaving: boolean;
  onSave: (data: CreateOrderData) => void;
}

const selectClassName =
  "h-9 w-full rounded-3xl border border-transparent bg-input/50 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

export default function CreateOrderForm({
  pickupRequests,
  laundryItems,
  isSaving,
  onSave,
}: CreateOrderFormProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [itemError, setItemError] = useState("");

  const { register, handleSubmit, formState } = useForm<CreateOrderSchema>({
    resolver: zodResolver(createOrderSchema),
    defaultValues: { orderId: "" },
  });
  const errors = formState.errors;

  let totalPieces = 0;

  for (const laundryItem of laundryItems) {
    const quantity = quantities[laundryItem.id];

    if (quantity) {
      totalPieces = totalPieces + quantity;
    }
  }

  function handleQuantityChange(laundryItemId: string, quantity: number) {
    const newQuantities = { ...quantities };
    newQuantities[laundryItemId] = quantity;

    setQuantities(newQuantities);
    setItemError("");
  }

  function handleSave(values: CreateOrderSchema) {
    const items: CreateOrderItem[] = [];

    for (const laundryItem of laundryItems) {
      const quantity = quantities[laundryItem.id];

      if (quantity) {
        items.push({ laundryItemId: laundryItem.id, quantity: quantity });
      }
    }

    if (items.length === 0) {
      setItemError("Please enter the quantity for at least one item");
      return;
    }

    onSave({
      orderId: values.orderId,
      totalWeight: values.totalWeight,
      items: items,
    });
  }

  return (
    <form
      onSubmit={handleSubmit(handleSave)}
      className="space-y-6 rounded-2xl border bg-white p-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="order-pickup">Pickup request</Label>
          <select
            id="order-pickup"
            className={selectClassName}
            {...register("orderId")}
          >
            <option value="">Choose a pickup request</option>
            {pickupRequests.map(function (pickupRequest) {
              return (
                <option key={pickupRequest.id} value={pickupRequest.id}>
                  {pickupRequest.invoiceNumber} - {pickupRequest.customerName}
                </option>
              );
            })}
          </select>
          {pickupRequests.length === 0 && (
            <p className="text-sm text-gray-500">
              No laundry has arrived at your outlet yet.
            </p>
          )}
          <FieldError message={errors.orderId?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="order-weight">Total weight (kg)</Label>
          <Input
            id="order-weight"
            type="number"
            step="0.1"
            placeholder="Example: 3.5"
            {...register("totalWeight", { valueAsNumber: true })}
          />
          <FieldError message={errors.totalWeight?.message} />
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="font-semibold text-[#102B55]">Laundry items</h2>
        <p className="text-sm text-gray-500">
          Enter how many pieces of each item the customer handed over.
        </p>
        <CreateOrderItems
          laundryItems={laundryItems}
          quantities={quantities}
          onQuantityChange={handleQuantityChange}
        />
        <FieldError message={itemError} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-500">
          Total items:{" "}
          <span className="font-semibold text-[#102B55]">
            {totalPieces} pcs
          </span>
        </p>
        <Button
          type="submit"
          disabled={isSaving}
          className="bg-[#1557C0] hover:bg-[#1049A5]"
        >
          {isSaving ? "Saving..." : "Create Order"}
        </Button>
      </div>
    </form>
  );
}
