import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { Address } from "@/lib/address.api";
import type { Outlet } from "@/lib/outlet.api";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  address?: Address;
  outlet?: Outlet;
  recipientName: string;
  date: string;
  time: string;
  notes: string;
  onConfirm: () => void;
}

export default function PickupConfirmationDialog({
  open,
  onOpenChange,
  address,
  outlet,
  recipientName,
  date,
  time,
  notes,
  onConfirm,
}: Props) {
  const fullAddress = address
    ? [
        address.address,
        address.district,
        address.city,
        address.province,
        address.postalCode,
      ]
        .filter(Boolean)
        .join(", ")
    : "No address selected";

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-h-[85vh] overflow-y-auto">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl text-[#102B55]">
            Confirm Your Pickup Request
          </AlertDialogTitle>
          <AlertDialogDescription>
            Please review your pickup information before continuing.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="space-y-4 rounded-xl bg-gray-50 p-4 text-sm">
          <div>
            <p className="font-semibold text-[#102B55]">Pickup Address</p>
            <p className="mt-1 text-gray-600">{fullAddress}</p>
          </div>

          <div>
            <p className="font-semibold text-[#102B55]">Recipient</p>
            <p className="mt-1 text-gray-600">
              {recipientName.trim() || "-"} · {address?.phone || "-"}
            </p>
          </div>

          <div>
            <p className="font-semibold text-[#102B55]">Assigned Outlet</p>
            <p className="mt-1 text-gray-600">
              {outlet?.name || "No outlet selected"}
            </p>
          </div>

          <div>
            <p className="font-semibold text-[#102B55]">Pickup Schedule</p>
            <p className="mt-1 text-gray-600">
              {date} · {time}
            </p>
          </div>

          <div>
            <p className="font-semibold text-[#102B55]">Additional Notes</p>
            <p className="mt-1 whitespace-pre-wrap text-gray-600">
              {notes.trim() || "No additional notes"}
            </p>
          </div>

          <p className="border-t pt-3 text-xs leading-relaxed text-gray-500">
            The final laundry price will be calculated after your laundry
            arrives at the outlet and is weighed.
          </p>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel>No, Go Back</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            variant="default"
            className="border-0 bg-[#1557C0] text-white hover:bg-[#1049A5]"
          >
            Yes, Confirm Pickup
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
