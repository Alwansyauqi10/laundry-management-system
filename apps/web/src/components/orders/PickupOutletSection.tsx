import { MapPin, ChevronDown, CheckCircle2, AlertCircle } from "lucide-react";
import type { OutletWithDistance } from "@/hooks/outlet/useNearestOutlets";

interface Props {
  outlets: OutletWithDistance[];
  selectedOutletId: string;
  nearestOutletId?: string;
  onSelect: (id: string) => void;
  loading: boolean;
  error: boolean;
}

export default function PickupOutletSection({
  outlets,
  selectedOutletId,
  nearestOutletId,
  onSelect,
  loading,
  error,
}: Props) {
  const selected = outlets.find((item) => item.outlet.id === selectedOutletId);

  if (loading) {
    return (
      <div className="rounded-xl border bg-white p-5 text-sm text-gray-500">
        Finding available outlets near your address...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-white p-5 text-sm text-red-500">
        Could not load available outlets. Please try again.
      </div>
    );
  }

  if (!outlets.length) {
    return (
      <div className="rounded-xl border bg-white p-5 text-sm text-gray-500">
        No outlets with valid location information were found.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 md:p-6">
      <div className="mb-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-[#102B55]">
          <MapPin className="h-5 w-5 text-[#1557C0]" />
          Choose Your Laundry Outlet
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Select an outlet that serves your pickup address.
        </p>
      </div>

      <label
        htmlFor="pickup-outlet"
        className="mb-2 block text-sm font-medium text-[#102B55]"
      >
        Available Outlets
      </label>

      <div className="relative">
        <select
          id="pickup-outlet"
          value={selectedOutletId}
          onChange={(event) => onSelect(event.target.value)}
          className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 text-sm text-[#102B55] shadow-sm outline-none focus:border-[#1557C0] focus:ring-2 focus:ring-blue-100"
        >
          {outlets.map((item) => (
            <option
              key={item.outlet.id}
              value={item.outlet.id}
              disabled={!item.isServiceable}
            >
              {item.outlet.name}
              {item.outlet.id === nearestOutletId ? " (Nearest)" : ""}
              {" - "}
              {item.distance.toFixed(2)} km
              {" - "}
              {item.isServiceable ? "Available" : "Outside service area"}
            </option>
          ))}
        </select>

        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
      </div>

      {selected && (
        <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold text-[#102B55]">
              {selected.outlet.name}
            </h3>

            {selected.outlet.id === nearestOutletId && (
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-[#1557C0]">
                Nearest Outlet
              </span>
            )}
          </div>

          <p className="mt-2 text-sm text-gray-600">
            {selected.outlet.address}
          </p>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-white p-3">
              <p className="text-xs text-gray-500">Distance</p>
              <p className="mt-1 font-semibold text-[#102B55]">
                {selected.distance.toFixed(2)} km
              </p>
            </div>

            <div className="rounded-lg bg-white p-3">
              <p className="text-xs text-gray-500">Service Radius</p>
              <p className="mt-1 font-semibold text-[#102B55]">
                {selected.outlet.serviceRadiusKm} km
              </p>
            </div>
          </div>

          <div
            className={`mt-3 flex items-center gap-2 text-sm font-medium ${
              selected.isServiceable ? "text-green-600" : "text-red-500"
            }`}
          >
            {selected.isServiceable ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}

            {selected.isServiceable
              ? "Your address is within this outlet's service area."
              : "Your address is outside this outlet's service area."}
          </div>
        </div>
      )}
    </div>
  );
}
