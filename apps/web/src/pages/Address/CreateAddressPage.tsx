import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, LocateFixed } from "lucide-react";
import { Button } from "@/components/ui/button";
import AddressMap, { type Coordinates } from "@/components/Address/AddressMap";
import type { CreateAddressData } from "@/lib/address.api";
import { useCreateAddress } from "@/hooks/address/useAddresses";
import AddressDetailsForm from "@/components/Address/AddressDetailsForm";

type AddressDetails = Omit<CreateAddressData, "latitude" | "longitude">;

const initialDetails: AddressDetails = {
  label: "",
  recipient: "",
  phone: "",
  address: "",
  province: "",
  city: "",
  district: "",
  postalCode: "",
  isPrimary: false,
};

function LocationCoordinates({ position }: { position: Coordinates | null }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-gray-50 p-4">
      <MapPin className="h-6 w-6 shrink-0 text-[#1557C0]" />
      <div>
        <p className="font-semibold text-[#102B55]">Selected Location</p>
        {position ? (
          <p className="mt-1 text-sm text-gray-500">
            Latitude: {position.latitude.toFixed(6)}
            <br />
            Longitude: {position.longitude.toFixed(6)}
          </p>
        ) : (
          <p className="mt-1 text-sm text-gray-400">
            Click on the map or press Locate Me
          </p>
        )}
      </div>
    </div>
  );
}

function getCurrentPosition(
  onSuccess: (position: Coordinates) => void,
  onError: (message: string) => void,
) {
  if (!navigator.geolocation) {
    onError("Your browser does not support location services.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    ({ coords }) =>
      onSuccess({
        latitude: coords.latitude,
        longitude: coords.longitude,
      }),
    () => onError("Location access denied or unavailable."),
    { enableHighAccuracy: true, timeout: 10000 },
  );
}

export default function CreateAddressPage() {
  const navigate = useNavigate();
  const createMutation = useCreateAddress();
  const [position, setPosition] = useState<Coordinates | null>(null);
  const [details, setDetails] = useState(initialDetails);
  const [error, setError] = useState("");
  const [isLocating, setIsLocating] = useState(false);

  function updateDetails(name: keyof AddressDetails, value: string | boolean) {
    setDetails((current) => ({ ...current, [name]: value }));
  }

  function locateMe() {
    setIsLocating(true);
    setError("");
    getCurrentPosition(
      (coordinates) => {
        setPosition(coordinates);
        setIsLocating(false);
      },
      (message) => {
        setError(message);
        setIsLocating(false);
      },
    );
  }

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const requiredFields: (keyof AddressDetails)[] = [
      "label",
      "recipient",
      "phone",
      "address",
      "province",
      "city",
      "district",
      "postalCode",
    ];

    const missingField = requiredFields.find(
      (field) => !String(details[field]).trim(),
    );

    if (missingField) {
      setError("Please fill in all required address details.");
      return;
    }

    if (!position) {
      setError("Please select a location on the map.");
      return;
    }

    setError("");

    await createMutation.mutateAsync({
      ...details,
      latitude: String(position.latitude),
      longitude: String(position.longitude),
    });

    navigate("/profile/address");
  }

  return (
    <div className="space-y-6">
      <Button asChild variant="outline">
        <Link to="/profile/address">← Back to Address</Link>
      </Button>

      <header>
        <h1 className="text-3xl font-bold text-[#102B55]">Create Address</h1>
        <p className="mt-1 text-gray-500">
          Enter your address details and select your location.
        </p>
      </header>

      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-2xl border bg-white p-6 shadow-sm"
      >
        <AddressDetailsForm value={details} onChange={updateDetails} />

        <div className="space-y-4 border-t pt-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-semibold text-[#102B55]">
                Location on Map <span className="text-red-500">*</span>
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Click the map or drag the marker to adjust your location.
              </p>
            </div>
            <Button type="button" onClick={locateMe} disabled={isLocating}>
              <LocateFixed className="mr-2 h-4 w-4" />
              {isLocating ? "Locating..." : "Locate Me"}
            </Button>
          </div>

          <AddressMap position={position} onPositionChange={setPosition} />
          <LocationCoordinates position={position} />
          {error && <p className="text-sm text-red-500">{error}</p>}
        </div>

        <div className="flex justify-end gap-3 border-t pt-6">
          <Button asChild variant="outline">
            <Link to="/profile/address">Cancel</Link>
          </Button>
          <Button
            type="submit"
            disabled={!position || createMutation.isPending}
            className="bg-[#1557C0] text-white hover:bg-[#1049A5]"
          >
            {createMutation.isPending ? "Saving..." : "Save Address"}
          </Button>
        </div>
      </form>
    </div>
  );
}
