import { MapPin, ChevronDown } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Address } from "@/lib/address.api";

interface PickupAddressSectionProps {
  addresses: Address[];
  selectedAddress?: Address;
  recipientName: string;
  loading: boolean;
  error: boolean;
  onAddressChange: (id: string) => void;
  onRecipientChange: (name: string) => void;
}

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

function AddressDropdown({
  addresses,
  selectedAddress,
  onChange,
}: {
  addresses: Address[];
  selectedAddress?: Address;
  onChange: (id: string) => void;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor="pickup-address">Select Saved Address</Label>
      <div className="relative">
        <select
          id="pickup-address"
          value={selectedAddress?.id ?? ""}
          onChange={(event) => onChange(event.target.value)}
          className={`${fieldClass} pr-10`}
        >
          {addresses.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label || "Saved location"} - {item.address}, {item.city}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
      </div>
    </div>
  );
}

function AddressDetails({ address }: { address: Address }) {
  return (
    <div className="space-y-3 rounded-xl border border-gray-100 bg-white p-4 md:p-5">
      <div>
        <h3 className="font-semibold text-[#102B55]">
          {address.label || "Saved location"}
        </h3>
        {address.isPrimary && (
          <span className="text-xs font-medium text-[#1557C0]">
            Primary address
          </span>
        )}
      </div>

      <div className="space-y-1 break-words text-sm text-gray-600">
        <p className="font-medium text-gray-900">{address.recipient}</p>
        <p>{address.phone}</p>
        <p>{getFullAddress(address)}</p>
      </div>

      <div className="rounded-lg bg-gray-50 p-3 text-xs leading-5 text-gray-500">
        Latitude: {Number(address.latitude).toFixed(6)}
        <br />
        Longitude: {Number(address.longitude).toFixed(6)}
      </div>
    </div>
  );
}

export default function PickupAddressSection({
  addresses,
  selectedAddress,
  recipientName,
  loading,
  error,
  onAddressChange,
  onRecipientChange,
}: PickupAddressSectionProps) {
  return (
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
        {loading && (
          <p className="text-sm text-gray-500">
            Loading your saved addresses...
          </p>
        )}

        {error && (
          <p className="text-sm text-red-500">
            Could not load your addresses. Please try again.
          </p>
        )}

        {!loading && !error && !addresses.length && (
          <p className="text-sm leading-6 text-gray-500">
            No saved addresses found. Please add an address in Settings →
            Address.
          </p>
        )}

        {!!addresses.length && (
          <>
            <AddressDropdown
              addresses={addresses}
              selectedAddress={selectedAddress}
              onChange={onAddressChange}
            />

            {selectedAddress && <AddressDetails address={selectedAddress} />}

            <div className="space-y-2">
              <Label htmlFor="recipient-name">Pickup Recipient Name</Label>
              <Input
                id="recipient-name"
                value={recipientName}
                onChange={(event) => onRecipientChange(event.target.value)}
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
  );
}
