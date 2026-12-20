import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { MapPin, LocateFixed } from "lucide-react";
import { Button } from "@/components/ui/button";
import AddressMap, { type Coordinates } from "@/components/Address/AddressMap";
import AddressDetailsForm from "@/components/Address/AddressDetailsForm";
import { useAddresses, useUpdateAddress } from "@/hooks/address/useAddresses";
import type { CreateAddressData } from "@/lib/address.api";

type AddressDetails = Omit<CreateAddressData, "latitude" | "longitude">;

function LocationCoordinates({ position }: { position: Coordinates | null }) {
  return (
    <div className="rounded-xl border bg-gray-50 p-4">
      <MapPin className="mb-2 h-6 w-6 text-[#1557C0]" />
      <p className="font-semibold text-[#102B55]">Selected Location</p>
      {position && (
        <p className="mt-1 text-sm text-gray-500">
          Latitude: {position.latitude.toFixed(6)}
          <br />
          Longitude: {position.longitude.toFixed(6)}
        </p>
      )}
    </div>
  );
}

export default function EditAddressPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: addresses = [], isLoading, isError } = useAddresses();
  const updateMutation = useUpdateAddress();

  const address = addresses.find((item) => item.id === id);

  const [details, setDetails] = useState<AddressDetails | null>(null);
  const [position, setPosition] = useState<Coordinates | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!address) return;

    setDetails({
      label: address.label,
      recipient: address.recipient,
      phone: address.phone,
      address: address.address,
      province: address.province,
      city: address.city,
      district: address.district,
      postalCode: address.postalCode,
      isPrimary: address.isPrimary,
    });

    setPosition({
      latitude: Number(address.latitude),
      longitude: Number(address.longitude),
    });
  }, [address]);

  function updateDetails(name: keyof AddressDetails, value: string | boolean) {
    setDetails((current) =>
      current ? { ...current, [name]: value } : current,
    );
  }

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!id || !details || !position) {
      setError("Please select a location on the map.");
      return;
    }

    try {
      await updateMutation.mutateAsync({
        id,
        data: {
          ...details,
          latitude: String(position.latitude),
          longitude: String(position.longitude),
        },
      });
      navigate("/profile/address");
    } catch {
      setError("Unable to update address. Please try again.");
    }
  }

  if (isLoading) return <p>Loading address...</p>;

  if (isError || !address) {
    return (
      <div className="space-y-4">
        <p className="text-red-500">Address not found.</p>
        <Button asChild variant="outline">
          <Link to="/profile/address">Back to Address</Link>
        </Button>
      </div>
    );
  }

  if (!details) return <p>Loading address details...</p>;

  return (
    <div className="space-y-6">
      <Button asChild variant="outline">
        <Link to="/profile/address">← Back to Address</Link>
      </Button>

      <header>
        <h1 className="text-3xl font-bold text-[#102B55]">Edit Address</h1>
        <p className="mt-1 text-gray-500">
          Update your address details and pickup location.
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
                Click the map or drag the marker to change your location.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => {
                if (!navigator.geolocation) {
                  setError("Location services are not supported.");
                  return;
                }

                navigator.geolocation.getCurrentPosition(
                  ({ coords }) => {
                    setPosition({
                      latitude: coords.latitude,
                      longitude: coords.longitude,
                    });
                    setError("");
                  },
                  () => setError("Unable to retrieve your location."),
                );
              }}
            >
              <LocateFixed className="mr-2 h-4 w-4" />
              Locate Me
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
            disabled={!position || updateMutation.isPending}
            className="bg-[#1557C0] text-white hover:bg-[#1049A5]"
          >
            {updateMutation.isPending ? "Updating..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}
