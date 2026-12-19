import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import FieldError from "@/components/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { LaundryItem, LaundryItemData } from "@/lib/laundry-item.api";
import {
  laundryItemSchema,
  type LaundryItemSchema,
} from "@/Schema/laundry-item";

interface LaundryItemFormProps {
  laundryItem: LaundryItem | null;
  isSaving: boolean;
  onSave: (data: LaundryItemData) => void;
  onCancel: () => void;
}

function getDefaultValues(laundryItem: LaundryItem | null) {
  if (!laundryItem) {
    return { code: "", name: "" };
  }

  return {
    code: laundryItem.code,
    name: laundryItem.name,
  };
}

export default function LaundryItemForm({
  laundryItem,
  isSaving,
  onSave,
  onCancel,
}: LaundryItemFormProps) {
  const { register, handleSubmit, formState } = useForm<LaundryItemSchema>({
    resolver: zodResolver(laundryItemSchema),
    defaultValues: getDefaultValues(laundryItem),
  });
  const errors = formState.errors;

  function handleSave(values: LaundryItemSchema) {
    const data: LaundryItemData = {
      code: values.code,
      name: values.name,
    };

    onSave(data);
  }

  return (
    <form
      onSubmit={handleSubmit(handleSave)}
      className="space-y-6 rounded-2xl border bg-white p-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="laundry-item-code">Code</Label>
          <Input
            id="laundry-item-code"
            placeholder="Example: SHIRT"
            {...register("code")}
          />
          <FieldError message={errors.code?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="laundry-item-name">Name</Label>
          <Input
            id="laundry-item-name"
            placeholder="Example: Shirt"
            {...register("name")}
          />
          <FieldError message={errors.name?.message} />
        </div>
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
          {isSaving ? "Saving..." : "Save Item"}
        </Button>
      </div>
    </form>
  );
}
