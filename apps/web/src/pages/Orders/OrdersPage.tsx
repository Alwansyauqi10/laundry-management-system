import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

import OrderPageHeader from "@/components/order/OrderPageHeader";
import PickupAddressSection from "@/components/order/PickupAddressSection";
import PickupScheduleSection from "@/components/order/PickupScheduleSection";
import OrderNotesSection from "@/components/order/OrderNotesSection";

import PickupOutletSection from "@/components/orders/PickupOutletSection";
import PickupConfirmationDialog from "@/components/orders/PickupConfirmationDialog";

import { useAddresses } from "@/hooks/address/useAddresses";
import { useNearestOutlet } from "@/hooks/outlet/useNearestOutlets";
import { useCreateOrder } from "@/hooks/order/useOrders";

import type { Address } from "@/lib/address.api";

function getSelectedAddress(addresses: Address[], selectedId: string) {
  return (
    addresses.find((item) => item.id === selectedId) ??
    addresses.find((item) => item.isPrimary) ??
    addresses[0]
  );
}

function validatePickupRequest(
  address: Address | undefined,
  recipient: string,
  dateTime: string,
  outletLoading: boolean,
  outletError: boolean,
  serviceable: boolean | undefined,
) {
  if (!address) return "Please select a pickup address.";
  if (!recipient.trim()) return "Please enter the recipient name.";
  if (!dateTime) return "Please select a pickup date and time.";
  if (new Date(dateTime).getTime() <= Date.now()) {
    return "Please select a future pickup time.";
  }
  if (outletLoading) return "Finding available outlets.";
  if (outletError) return "Could not load available outlets.";
  if (serviceable === undefined) return "Please select a laundry outlet.";
  if (!serviceable)
    return "Your address is outside the selected outlet's service area.";
  return null;
}

export default function OrdersPage() {
  const navigate = useNavigate();
  const createOrderMutation = useCreateOrder();
  const { data: addresses = [], isLoading, isError } = useAddresses();

  const [selectedId, setSelectedId] = useState("");
  const [selectedOutletId, setSelectedOutletId] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [notes, setNotes] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const selectedAddress = getSelectedAddress(addresses, selectedId);

  useEffect(() => {
    setRecipientName(selectedAddress?.recipient ?? "");
  }, [selectedAddress?.id]);

  const {
    outlets,
    nearest,
    isLoading: outletsLoading,
    isError: outletsError,
  } = useNearestOutlet(selectedAddress);

  useEffect(() => {
    setSelectedOutletId(nearest?.outlet.id ?? "");
  }, [selectedAddress?.id, nearest?.outlet.id]);

  const selectedOutlet = outlets.find(
    (item) => item.outlet.id === selectedOutletId,
  );

  function handleRequestPickup() {
    const error = validatePickupRequest(
      selectedAddress,
      recipientName,
      dateTime,
      outletsLoading,
      outletsError,
      selectedOutlet?.isServiceable,
    );

    if (error) return toast.error(error);
    setDialogOpen(true);
  }

  function handleConfirmPickup() {
    if (!selectedAddress || !selectedOutlet?.isServiceable) return;

    createOrderMutation.mutate(
      {
        addressId: selectedAddress.id,
        outletId: selectedOutlet.outlet.id,
        pickupRecipientName: recipientName.trim(),
        pickupScheduleAt: new Date(dateTime).toISOString(),
        notes: notes.trim() || undefined,
      },
      {
        onSuccess: (order) => {
          setDialogOpen(false);
          navigate(`/orders/${order.id}`);
        },
      },
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-7 md:px-8 md:py-10">
        <OrderPageHeader />

        <div className="space-y-5 md:space-y-6">
          <PickupAddressSection
            addresses={addresses}
            selectedAddress={selectedAddress}
            recipientName={recipientName}
            loading={isLoading}
            error={isError}
            onAddressChange={setSelectedId}
            onRecipientChange={setRecipientName}
          />

          <PickupOutletSection
            outlets={outlets}
            selectedOutletId={selectedOutletId}
            nearestOutletId={nearest?.outlet.id}
            onSelect={setSelectedOutletId}
            loading={outletsLoading}
            error={outletsError}
          />

          <PickupScheduleSection dateTime={dateTime} onChange={setDateTime} />

          <OrderNotesSection notes={notes} onChange={setNotes} />

          <div className="border-t border-gray-200 pt-5">
            <Button
              onClick={handleRequestPickup}
              disabled={
                isLoading ||
                isError ||
                !addresses.length ||
                outletsLoading ||
                outletsError ||
                !selectedOutlet?.isServiceable ||
                createOrderMutation.isPending
              }
              className="h-12 w-full rounded-xl bg-[#1557C0] text-base font-semibold text-white hover:bg-[#1049A5]"
            >
              {createOrderMutation.isPending
                ? "Submitting Pickup Request..."
                : "Request Pickup"}
            </Button>
          </div>
        </div>
      </main>

      <Footer />

      <PickupConfirmationDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        address={selectedAddress}
        recipientName={recipientName.trim()}
        outlet={selectedOutlet?.outlet}
        date={dateTime.split("T")[0] ?? ""}
        time={dateTime.split("T")[1] ?? ""}
        notes={notes}
        onConfirm={handleConfirmPickup}
      />
    </div>
  );
}
