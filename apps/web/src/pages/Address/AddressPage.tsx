import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAddresses, useDeleteAddress } from "@/hooks/address/useAddresses";
import type { Address } from "@/lib/address.api";

function AddressCard({
  address,
  onDelete,
  deleting,
}: {
  address: Address;
  onDelete: () => void;
  deleting: boolean;
}) {
  const locationDetails = [
    address.address,
    address.district,
    address.city,
    address.province,
    address.postalCode,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <article className="space-y-4 rounded-2xl border bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-[#102B55]">
            {address.label || "Saved location"}
          </h2>
          {address.isPrimary && (
            <span className="text-xs font-medium text-[#1557C0]">
              Primary address
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link to={`/profile/address/edit/${address.id}`}>Edit</Link>
          </Button>

          <Button
            variant="outline"
            disabled={deleting}
            onClick={onDelete}
            className="text-red-600 hover:text-red-700"
          >
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>

      <div className="space-y-1">
        {address.recipient && (
          <p className="font-medium">{address.recipient}</p>
        )}
        {address.phone && (
          <p className="text-sm text-gray-500">{address.phone}</p>
        )}
        {locationDetails && (
          <p className="text-sm text-gray-600">{locationDetails}</p>
        )}
      </div>

      <div className="rounded-xl bg-gray-50 p-4">
        <h3 className="text-sm font-semibold text-[#102B55]">
          Location Coordinates
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          Latitude: {Number(address.latitude).toFixed(6)}
        </p>
        <p className="text-sm text-gray-600">
          Longitude: {Number(address.longitude).toFixed(6)}
        </p>
      </div>
    </article>
  );
}

function AddressPage() {
  const { data: addresses = [], isLoading, isError } = useAddresses();
  const deleteMutation = useDeleteAddress();

  function handleDelete(id: string) {
    if (window.confirm("Are you sure you want to delete this address?")) {
      deleteMutation.mutate(id);
    }
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#102B55]">Address</h1>
          <p className="mt-1 text-gray-500">Manage your delivery addresses</p>
        </div>

        <Button asChild className="bg-[#1557C0] hover:bg-[#1049A5]">
          <Link to="/profile/address/create">+ Create Address</Link>
        </Button>
      </header>

      {isLoading && <p className="text-gray-500">Loading addresses...</p>}

      {isError && (
        <p className="text-red-500">
          Could not load your addresses. Try again.
        </p>
      )}

      {!isLoading && !isError && addresses.length === 0 && (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border bg-white p-8 text-center shadow-sm">
          <div>
            <h2 className="font-semibold text-[#102B55]">No addresses yet</h2>
            <p className="mt-2 text-sm text-gray-500">
              Add an address for your laundry pickup and delivery.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {addresses.map((address) => (
          <AddressCard
            key={address.id}
            address={address}
            deleting={deleteMutation.isPending}
            onDelete={() => handleDelete(address.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default AddressPage;
