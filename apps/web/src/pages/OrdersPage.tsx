import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, CalendarDays, ChevronDown } from "lucide-react";
import { toast } from "sonner";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

import PickupOutletSection from "@/components/orders/PickupOutletSection";
import PickupConfirmationDialog from "@/components/orders/PickupConfirmationDialog";

import { useAddresses } from "@/hooks/address/useAddresses";
import { useNearestOutlet } from "@/hooks/outlet/useNearestOutlets";
import type { Address } from "@/lib/address.api";

const timeSlots = [
  "08:00 - 10:00",
  "10:00 - 12:00",
  "13:00 - 15:00",
  "15:00 - 17:00",
];

const fieldClass =
  "h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 text-sm text-[#102B55] shadow-sm outline-none transition focus:border-[#1557C0] focus:ring-2 focus:ring-blue-100";

function getFullAddress(address: Address) {
  return [
    address.address,
    address.district,
    address.city,
    address.province,
    address.postalCode,
  ]
    .filter(Boolean)
    .join(", ");
}

function getToday() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().split("T")[0];
}

function DropdownArrow() {
  return (
    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
  );
}

export default function OrdersPage() {
  const navigate = useNavigate();

  const { data: addresses = [], isLoading, isError } = useAddresses();

  const [selectedId, setSelectedId] = useState("");
  const [selectedOutletId, setSelectedOutletId] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(timeSlots[0]);
  const [notes, setNotes] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const selectedAddress =
    addresses.find((item) => item.id === selectedId) ??
    addresses.find((item) => item.isPrimary) ??
    addresses[0];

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
    if (!selectedAddress) {
      return toast.error("Please select a pickup address.");
    }

    if (!recipientName.trim()) {
      return toast.error("Please enter the recipient name.");
    }

    if (!date) {
      return toast.error("Please select a pickup date.");
    }

    if (date < getToday()) {
      return toast.error("Please select a valid date.");
    }

    if (outletsLoading) {
      return toast.error("Finding available outlets.");
    }

    if (outletsError) {
      return toast.error("Could not load available outlets.");
    }

    if (!selectedOutlet) {
      return toast.error("Please select a laundry outlet.");
    }

    if (!selectedOutlet.isServiceable) {
      return toast.error(
        "Your address is outside the selected outlet's service area.",
      );
    }

    setDialogOpen(true);
  }

  function handleConfirmPickup() {
    if (!selectedAddress || !selectedOutlet?.isServiceable) return;

    setDialogOpen(false);

    navigate("/orders/DEMO-001", {
      state: {
        address: getFullAddress(selectedAddress),
        recipient: recipientName.trim(),
        phone: selectedAddress.phone,
        date,
        time,
        notes,
        outlet: {
          id: selectedOutlet.outlet.id,
          name: selectedOutlet.outlet.name,
          address: selectedOutlet.outlet.address,
          distance: selectedOutlet.distance,
        },
      },
    });
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-7 md:px-8 md:py-10">
        <header className="mb-6 md:mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#1557C0] md:text-sm">
            Laundry Services
          </p>

          <h1 className="text-2xl font-bold text-[#102B55] md:text-4xl">
            Schedule a Pickup
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500 md:text-base">
            Let us take care of your laundry. Schedule a pickup at your
            convenience.
          </p>
        </header>

        <div className="space-y-5 md:space-y-6">
          <div className="space-y-5 md:space-y-6">
            {/* Pickup Address */}
            <Card>
              <CardHeader className="p-5 md:p-6">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MapPin className="h-5 w-5 text-[#1557C0]" />
                  Pickup Address
                </CardTitle>

                <CardDescription>
                  Choose where our driver should collect your laundry.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5 px-5 pb-5 md:px-6 md:pb-6">
                {isLoading && (
                  <p className="text-sm text-gray-500">
                    Loading your saved addresses...
                  </p>
                )}

                {isError && (
                  <p className="text-sm text-red-500">
                    Could not load your addresses. Please try again.
                  </p>
                )}

                {!isLoading && !isError && !addresses.length && (
                  <p className="text-sm leading-6 text-gray-500">
                    No saved addresses found. Please add an address in Settings
                    → Address.
                  </p>
                )}

                {!!addresses.length && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="pickup-address">
                        Select Saved Address
                      </Label>

                      <div className="relative">
                        <select
                          id="pickup-address"
                          value={selectedAddress?.id ?? ""}
                          onChange={(event) =>
                            setSelectedId(event.target.value)
                          }
                          className={`${fieldClass} pr-10`}
                        >
                          {addresses.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.label || "Saved location"} - {item.address},{" "}
                              {item.city}
                            </option>
                          ))}
                        </select>

                        <DropdownArrow />
                      </div>
                    </div>

                    {selectedAddress && (
                      <div className="space-y-3 rounded-xl border border-gray-100 bg-white p-4 md:p-5">
                        <div>
                          <h3 className="font-semibold text-[#102B55]">
                            {selectedAddress.label || "Saved location"}
                          </h3>

                          {selectedAddress.isPrimary && (
                            <span className="text-xs font-medium text-[#1557C0]">
                              Primary address
                            </span>
                          )}
                        </div>

                        <div className="space-y-1 break-words text-sm text-gray-600">
                          <p className="font-medium text-gray-900">
                            {selectedAddress.recipient}
                          </p>
                          <p>{selectedAddress.phone}</p>
                          <p>{getFullAddress(selectedAddress)}</p>
                        </div>

                        <div className="rounded-lg bg-gray-50 p-3 text-xs leading-5 text-gray-500">
                          Latitude:{" "}
                          {Number(selectedAddress.latitude).toFixed(6)}
                          <br />
                          Longitude:{" "}
                          {Number(selectedAddress.longitude).toFixed(6)}
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="recipient-name">
                        Pickup Recipient Name
                      </Label>

                      <Input
                        id="recipient-name"
                        value={recipientName}
                        onChange={(event) =>
                          setRecipientName(event.target.value)
                        }
                        placeholder="Who will hand over the laundry?"
                        className="h-12 rounded-xl bg-white"
                        maxLength={100}
                      />

                      <p className="text-xs leading-5 text-gray-500">
                        Enter the name of the person our driver should contact.
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Outlet Selection */}
            <PickupOutletSection
              outlets={outlets}
              selectedOutletId={selectedOutletId}
              nearestOutletId={nearest?.outlet.id}
              onSelect={setSelectedOutletId}
              loading={outletsLoading}
              error={outletsError}
            />

            {/* Pickup Schedule */}
            <Card>
              <CardHeader className="p-5 md:p-6">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <CalendarDays className="h-5 w-5 text-[#1557C0]" />
                  Pickup Schedule
                </CardTitle>

                <CardDescription>
                  Select your preferred pickup date and time.
                </CardDescription>
              </CardHeader>

              <CardContent className="grid gap-5 px-5 pb-5 md:grid-cols-2 md:px-6 md:pb-6">
                <div className="space-y-2">
                  <Label htmlFor="pickup-date">Pickup Date</Label>

                  <input
                    id="pickup-date"
                    type="date"
                    min={getToday()}
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className={fieldClass}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pickup-time">Pickup Time</Label>

                  <div className="relative">
                    <select
                      id="pickup-time"
                      value={time}
                      onChange={(event) => setTime(event.target.value)}
                      className={`${fieldClass} pr-10`}
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>

                    <DropdownArrow />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Notes */}
            <Card>
              <CardHeader className="p-5 md:p-6">
                <CardTitle className="text-lg">Additional Notes</CardTitle>

                <CardDescription>
                  Special instructions for your pickup driver (Optional).
                </CardDescription>
              </CardHeader>

              <CardContent className="px-5 pb-5 md:px-6 md:pb-6">
                <Textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Example: Please call me when you arrive..."
                  rows={3}
                  className="resize-none"
                />
              </CardContent>
            </Card>
          </div>

          {/* Request Pickup */}
          <div className="border-t border-gray-200 pt-5">
            <Button
              onClick={handleRequestPickup}
              disabled={
                isLoading ||
                isError ||
                !addresses.length ||
                outletsLoading ||
                outletsError ||
                !selectedOutlet?.isServiceable
              }
              className="h-12 w-full rounded-xl bg-[#1557C0] text-base font-semibold text-white hover:bg-[#1049A5]"
            >
              Request Pickup
            </Button>
          </div>
        </div>
      </main>

      <Footer />

      {/* Pickup Confirmation */}
      <PickupConfirmationDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        address={selectedAddress}
        recipientName={recipientName.trim()}
        outlet={selectedOutlet?.outlet}
        date={date}
        time={time}
        notes={notes}
        onConfirm={handleConfirmPickup}
      />
    </div>
  );
}
