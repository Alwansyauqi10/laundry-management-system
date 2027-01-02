import { CalendarDays } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";

interface PickupScheduleSectionProps {
  dateTime: string;
  onChange: (value: string) => void;
}

function getMinimumDateTime() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
}

export default function PickupScheduleSection({
  dateTime,
  onChange,
}: PickupScheduleSectionProps) {
  return (
    <Card>
      <CardHeader className="p-5 md:p-6">
        <CardTitle className="flex items-center gap-2 text-lg">
          <CalendarDays className="h-5 w-5 text-[#1557C0]" />
          Pickup Schedule
        </CardTitle>
        <CardDescription>
          Select your preferred pickup date and time.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-5 pb-5 md:px-6 md:pb-6">
        <div className="space-y-2">
          <Label htmlFor="pickup-datetime">Pickup Date and Time</Label>
          <input
            id="pickup-datetime"
            type="datetime-local"
            min={getMinimumDateTime()}
            value={dateTime}
            onChange={(event) => onChange(event.target.value)}
            className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-[#102B55] shadow-sm outline-none transition focus:border-[#1557C0] focus:ring-2 focus:ring-blue-100"
          />
          <p className="text-xs leading-5 text-gray-500">
            Please choose a future date and time for your laundry pickup.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
