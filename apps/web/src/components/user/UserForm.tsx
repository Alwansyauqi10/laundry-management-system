import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type {
  EmployeeData,
  EmployeeRole,
  User,
} from "@/lib/feature 2/user.api";
import {
  createEmployeeSchema,
  updateEmployeeSchema,
  type EmployeeSchema,
} from "@/Schema/feature 2/user";

interface UserFormProps {
  user: User | null;
  isSaving: boolean;
  onSave: (data: EmployeeData) => void;
  onCancel: () => void;
}

const selectClassName =
  "h-9 w-full rounded-3xl border border-transparent bg-input/50 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

function getDefaultValues(user: User | null) {
  if (!user) {
    return { name: "", email: "", phone: "", password: "" };
  }

  let phone = "";
  let role: EmployeeRole = "WORKER";

  if (user.phone) {
    phone = user.phone;
  }

  if (user.role === "OUTLET_ADMIN" || user.role === "DRIVER") {
    role = user.role;
  }

  return {
    name: user.name,
    email: user.email,
    phone: phone,
    role: role,
    password: "",
  };
}

function FieldError({ message }: { message: string | undefined }) {
  if (!message) {
    return null;
  }

  return <p className="text-sm text-red-500">{message}</p>;
}

export default function UserForm({
  user,
  isSaving,
  onSave,
  onCancel,
}: UserFormProps) {
  let schema = createEmployeeSchema;
  let passwordLabel = "Password";

  if (user) {
    schema = updateEmployeeSchema;
    passwordLabel = "New password (leave empty to keep the current one)";
  }

  const { register, handleSubmit, formState } = useForm<EmployeeSchema>({
    resolver: zodResolver(schema),
    defaultValues: getDefaultValues(user),
  });
  const errors = formState.errors;

  function handleSave(values: EmployeeSchema) {
    const data: EmployeeData = {
      name: values.name,
      email: values.email,
      role: values.role,
    };

    if (values.phone !== "") {
      data.phone = values.phone;
    }

    if (values.password !== "") {
      data.password = values.password;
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
          <Label htmlFor="user-name">Name</Label>
          <Input id="user-name" {...register("name")} />
          <FieldError message={errors.name?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="user-email">Email</Label>
          <Input id="user-email" type="email" {...register("email")} />
          <FieldError message={errors.email?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="user-phone">Phone (optional)</Label>
          <Input id="user-phone" {...register("phone")} />
          <FieldError message={errors.phone?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="user-role">Role</Label>
          <select
            id="user-role"
            className={selectClassName}
            {...register("role")}
          >
            <option value="">Choose a role</option>
            <option value="OUTLET_ADMIN">Outlet Admin</option>
            <option value="WORKER">Worker</option>
            <option value="DRIVER">Driver</option>
          </select>
          <FieldError message={errors.role?.message} />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="user-password">{passwordLabel}</Label>
          <Input
            id="user-password"
            type="password"
            autoComplete="new-password"
            {...register("password")}
          />
          <FieldError message={errors.password?.message} />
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
          {isSaving ? "Saving..." : "Save Employee"}
        </Button>
      </div>
    </form>
  );
}
