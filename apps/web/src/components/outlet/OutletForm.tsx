import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import AddressMap, { type Coordinates } from "@/components/Address/AddressMap";
import FieldError from "@/components/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Outlet, OutletData } from "@/lib/outlet.api";
import { outletSchema, type OutletSchema } from "@/Schema/outlet";

interface OutletFormProps {
  outlet: Outlet | null;
  isSaving: boolean;
  onSave: (data: OutletData) => void;
  onCancel: () => void;
}

function getDefaultValues(outlet: Outlet | null) {
  if (!outlet) {
    return { code: "", name: "", address: "", phone: "" };
  }

  let phone = "";

  if (outlet.phone) {
    phone = outlet.phone;
  }

  return {
    code: outlet.code,
    name: outlet.name,
    address: outlet.address,
    phone: phone,
    pricePerKg: outlet.pricePerKg,
    serviceRadiusKm: outlet.serviceRadiusKm,
  };
}

function getDefaultPosition(outlet: Outlet | null) {
  if (!outlet) {
    return null;
  }

  return { latitude: outlet.latitude, longitude: outlet.longitude };
}

export default function OutletForm({
  outlet,
  isSaving,
  onSave,
  onCancel,
}: OutletFormProps) {
  const [position, setPosition] = useState<Coordinates | null>(
    getDefaultPosition(outlet),
  );
  const [locationError, setLocationError] = useState("");

  const { register, handleSubmit, formState } = useForm<OutletSchema>({
    resolver: zodResolver(outletSchema),
    defaultValues: getDefaultValues(outlet),
  });
  const errors = formState.errors;

  let locationText = "Click on the map to choose the outlet location.";

  if (position) {
    locationText =
      "Latitude: " +
      position.latitude.toFixed(6) +
      ", Longitude: " +
      position.longitude.toFixed(6);
  }

  function handlePositionChange(newPosition: Coordinates) {
    setPosition(newPosition);
    setLocationError("");
  }

  function handleSave(values: OutletSchema) {
    if (!position) {
      setLocationError("Please choose the outlet location on the map");
      return;
    }

    const data: OutletData = {
      code: values.code,
      name: values.name,
      address: values.address,
      latitude: position.latitude,
      longitude: position.longitude,
      serviceRadiusKm: values.serviceRadiusKm,
      pricePerKg: values.pricePerKg,
    };

    if (values.phone !== "") {
      data.phone = values.phone;
    }

    onSave(data);
  }

  return (
    <form
      onSubmit={handleSubmit(handleSave)}
      className="space-y-6 rounded-2xl border bg-white p-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="outlet-code">Code</Label>
          <Input id="outlet-code" {...register("code")} />
          <FieldError message={errors.code?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="outlet-name">Name</Label>
          <Input id="outlet-name" {...register("name")} />
          <FieldError message={errors.name?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="outlet-address">Address</Label>
          <Input id="outlet-address" {...register("address")} />
          <FieldError message={errors.address?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="outlet-phone">Phone (optional)</Label>
          <Input id="outlet-phone" {...register("phone")} />
          <FieldError message={errors.phone?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="outlet-price">Price per kg (Rp)</Label>
          <Input
            id="outlet-price"
            type="number"
            {...register("pricePerKg", { valueAsNumber: true })}
          />
          <FieldError message={errors.pricePerKg?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="outlet-radius">Service radius (km)</Label>
          <Input
            id="outlet-radius"
            type="number"
            step="0.1"
            {...register("serviceRadiusKm", { valueAsNumber: true })}
          />
          <FieldError message={errors.serviceRadiusKm?.message} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Outlet location</Label>
        <p className="text-sm text-gray-500">{locationText}</p>
        <AddressMap
          position={position}
          onPositionChange={handlePositionChange}
        />
        <FieldError message={locationError} />
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSaving}
          className="bg-[#1557C0] hover:bg-[#1049A5]"
        >
          {isSaving ? "Saving..." : "Save Outlet"}
        </Button>
      </div>
    </form>
  );
}
