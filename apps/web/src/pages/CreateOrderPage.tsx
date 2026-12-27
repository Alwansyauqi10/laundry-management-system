import { toast } from "sonner";
import CreateOrderForm from "@/components/admin-order/CreateOrderForm";
import type { PickupRequest } from "@/lib/create-order.api";
import type { LaundryItem } from "@/lib/laundry-item.api";

export default function CreateOrderPage() {
  const pickupRequests: PickupRequest[] = [];
  const laundryItems: LaundryItem[] = [];

  function handleSave() {
    toast.info("Orders cannot be saved yet. The order API is not connected.");
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-[#102B55]">Create Order</h1>
        <p className="mt-1 text-gray-500">
          Enter the weight and items of laundry that arrived at your outlet
        </p>
      </header>

      <CreateOrderForm
        pickupRequests={pickupRequests}
        laundryItems={laundryItems}
        isSaving={false}
        onSave={handleSave}
      />
    </div>
  );
}
