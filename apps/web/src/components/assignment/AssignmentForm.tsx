import { useState } from "react";
import type { FormEvent } from "react";
import FieldError from "@/components/FieldError";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { AssignData, Employee } from "@/lib/assignment.api";
import type { Outlet } from "@/lib/outlet.api";

interface AssignmentFormProps {
  employee: Employee;
  outlets: Outlet[];
  isSaving: boolean;
  onSave: (data: AssignData) => void;
  onCancel: () => void;
}

const selectClassName =
  "h-9 w-full rounded-3xl border border-transparent bg-input/50 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

function getDefaultOutletId(employee: Employee) {
  if (employee.outlet) {
    return employee.outlet.id;
  }

  return "";
}

export default function AssignmentForm({
  employee,
  outlets,
  isSaving,
  onSave,
  onCancel,
}: AssignmentFormProps) {
  const [outletId, setOutletId] = useState(getDefaultOutletId(employee));
  const [outletError, setOutletError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (outletId === "") {
      setOutletError("Please choose an outlet");
      return;
    }

    onSave({ userId: employee.id, outletId: outletId });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border bg-white p-6"
    >
      <div>
        <p className="font-semibold text-[#102B55]">{employee.name}</p>
        <p className="text-sm text-gray-500">{employee.email}</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="assignment-outlet">Outlet</Label>
        <select
          id="assignment-outlet"
          className={selectClassName}
          value={outletId}
          onChange={function (event) {
            setOutletId(event.target.value);
            setOutletError("");
          }}
        >
          <option value="">Choose an outlet</option>
          {outlets.map(function (outlet) {
            return (
              <option key={outlet.id} value={outlet.id}>
                {outlet.code} - {outlet.name}
              </option>
            );
          })}
        </select>
        <FieldError message={outletError} />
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
          {isSaving ? "Saving..." : "Save"}
        </Button>
      </div>
    </form>
  );
}
