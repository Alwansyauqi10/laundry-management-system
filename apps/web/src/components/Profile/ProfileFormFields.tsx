import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { FieldError, UseFormRegister } from "react-hook-form";
import type { ProfileSchema } from "@/Schema/profile";

type FieldName = "name" | "phone";

export function ProfileInputField({
  name,
  label,
  register,
  error,
  placeholder,
}: {
  name: FieldName;
  label: string;
  register: UseFormRegister<ProfileSchema>;
  error?: FieldError;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name} className="font-semibold text-[#102B55]">
        {label}
      </Label>
      <Input
        id={name}
        {...register(name)}
        placeholder={placeholder}
        className="h-12 bg-gray-50 md:h-14"
      />
      {error && <p className="text-sm text-red-500">{error.message}</p>}
    </div>
  );
}

export function ProfileEmailField({ email }: { email: string }) {
  return (
    <div className="space-y-2">
      <Label htmlFor="email" className="font-semibold text-[#102B55]">
        Email
      </Label>
      <Input
        id="email"
        value={email}
        disabled
        className="h-12 bg-gray-100 text-gray-500 md:h-14"
      />
      <p className="text-xs leading-5 text-gray-500">
        Email cannot be changed directly. It requires email verification.
      </p>
    </div>
  );
}

export function ProfileSaveButton({
  pending,
  disabled,
}: {
  pending: boolean;
  disabled: boolean;
}) {
  return (
    <div className="border-t border-gray-100 pt-5 md:pt-6">
      <Button
        type="submit"
        disabled={disabled || pending}
        className="h-12 w-full bg-[#1557C0] text-white hover:bg-[#1049A5] md:w-auto md:px-8"
      >
        {pending ? "Saving..." : "Save Changes"}
      </Button>
    </div>
  );
}
