import type { CreateAddressData } from "@/lib/address.api";

type AddressDetails = Omit<CreateAddressData, "latitude" | "longitude">;

const fields: { name: keyof AddressDetails; label: string }[] = [
  { name: "label", label: "Address Label (Home, Work, etc.)" },
  { name: "recipient", label: "Recipient Name" },
  { name: "phone", label: "Phone Number" },
  { name: "address", label: "Street Address" },
  { name: "province", label: "Province" },
  { name: "city", label: "City" },
  { name: "district", label: "District" },
  { name: "postalCode", label: "Postal Code" },
];

export default function AddressDetailsForm({
  value,
  onChange,
}: {
  value: AddressDetails;
  onChange: (name: keyof AddressDetails, value: string | boolean) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((field) => (
        <label key={field.name} className="space-y-2 text-sm font-medium">
          <span className="text-[#102B55]">
            {field.label} <span className="text-red-500">*</span>
          </span>
          <input
            required
            type={field.name === "phone" ? "tel" : "text"}
            value={String(value[field.name] ?? "")}
            onChange={(event) => onChange(field.name, event.target.value)}
            className="w-full rounded-lg border px-3 py-2.5 outline-none focus:border-[#1557C0]"
          />
        </label>
      ))}

      <label className="flex items-center gap-2 text-sm text-[#102B55] sm:col-span-2">
        <input
          type="checkbox"
          checked={value.isPrimary}
          onChange={(event) => onChange("isPrimary", event.target.checked)}
        />
        Set as primary address
      </label>
    </div>
  );
}
