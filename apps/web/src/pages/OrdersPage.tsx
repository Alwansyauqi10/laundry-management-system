import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, CalendarDays, Store, Package } from "lucide-react";
import { toast } from "sonner";

const addresses = [
  {
    id: "1",
    label: "Home",
    recipient: "John Doe",
    address: "Jl. Ir. H. Juanda No. 45, Bandung",
    phone: "081234567890",
    outlet: "Laundrix Outlet - Dago",
    distance: "2.4 km",
  },
  {
    id: "2",
    label: "Apartment",
    recipient: "John Doe",
    address: "Jl. Cihampelas No. 12, Bandung",
    phone: "081234567890",
    outlet: "Laundrix Outlet - Cihampelas",
    distance: "1.8 km",
  },
  {
    id: "3",
    label: "Office",
    recipient: "John Doe",
    address: "Jl. Dipati Ukur No. 20, Bandung",
    phone: "081234567890",
    outlet: "Laundrix Outlet - Dago",
    distance: "3.1 km",
  },
];

const timeSlots = [
  "08:00 - 10:00",
  "10:00 - 12:00",
  "13:00 - 15:00",
  "15:00 - 17:00",
];
type Address = (typeof addresses)[number];

function PageHeading() {
  return (
    <div className="mb-8">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#1557C0]">
        Laundry Services
      </p>
      <h1 className="text-3xl font-bold text-[#102B55] md:text-4xl">
        Schedule a Pickup
      </h1>
      <p className="mt-2 text-gray-500">
        Let us take care of your laundry. Schedule a pickup at your convenience.
      </p>
    </div>
  );
}

function AddressSection({
  selected,
  onChange,
}: {
  selected: string;
  onChange: (value: string) => void;
}) {
  const address =
    addresses.find((item) => item.id === selected) ?? addresses[0];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <MapPin className="h-5 w-5 text-[#1557C0]" /> Pickup Address
        </CardTitle>
        <CardDescription>
          Select your saved address for laundry pickup.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="pickup-address">Saved Address</Label>
          <select
            id="pickup-address"
            value={selected}
            onChange={(e) => onChange(e.target.value)}
            className="h-11 w-full rounded-md border border-gray-200 bg-white px-3 text-sm"
          >
            {addresses.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label} - {item.address}
              </option>
            ))}
          </select>
        </div>
        <div className="rounded-lg border border-gray-200 p-4">
          <p className="font-semibold text-[#102B55]">{address.recipient}</p>
          <p className="mt-1 text-sm text-gray-500">{address.phone}</p>
          <p className="mt-1 text-sm text-gray-600">{address.address}</p>
        </div>
        <div className="rounded-lg bg-blue-50 p-4">
          <div className="flex items-center gap-2 font-semibold text-[#102B55]">
            <Store className="h-5 w-5 text-[#1557C0]" /> Nearest Laundrix Outlet
          </div>
          <p className="mt-2 font-medium text-[#1557C0]">{address.outlet}</p>
          <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="h-4 w-4" /> Approximately {address.distance} away
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function ScheduleSection({
  date,
  time,
  setDate,
  setTime,
}: {
  date: string;
  time: string;
  setDate: (v: string) => void;
  setTime: (v: string) => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <CalendarDays className="h-5 w-5 text-[#1557C0]" /> Pickup Schedule
        </CardTitle>
        <CardDescription>
          Select your preferred pickup date and time.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="pickup-date">Pickup Date</Label>
          <input
            id="pickup-date"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pickup-time">Pickup Time</Label>
          <select
            id="pickup-time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm"
          >
            {timeSlots.map((slot) => (
              <option key={slot}>{slot}</option>
            ))}
          </select>
        </div>
      </CardContent>
    </Card>
  );
}

function NotesSection({
  notes,
  setNotes,
}: {
  notes: string;
  setNotes: (v: string) => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Additional Notes</CardTitle>
        <CardDescription>
          Special instructions for your pickup driver (Optional).
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Example: Please call me when you arrive..."
          rows={3}
        />
      </CardContent>
    </Card>
  );
}

function OrderSummary({
  address,
  date,
  time,
}: {
  address: Address;
  date: string;
  time: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Package className="h-5 w-5 text-[#1557C0]" /> Pickup Summary
        </CardTitle>
        <CardDescription>Review your pickup details.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div>
          <p className="text-gray-500">Pickup Address</p>
          <p className="mt-1 font-medium text-[#102B55]">{address.address}</p>
        </div>
        <div>
          <p className="text-gray-500">Pickup Date</p>
          <p className="mt-1 font-medium text-[#102B55]">
            {date || "Not selected"}
          </p>
        </div>
        <div>
          <p className="text-gray-500">Pickup Time</p>
          <p className="mt-1 font-medium text-[#102B55]">{time}</p>
        </div>
        <div>
          <p className="text-gray-500">Nearest Outlet</p>
          <p className="mt-1 font-medium text-[#102B55]">{address.outlet}</p>
        </div>
        <div className="border-t pt-4">
          <p className="text-xs leading-relaxed text-gray-500">
            The final laundry price will be calculated after your laundry
            arrives at the outlet and is weighed.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function CreatePickupOrderPage() {
  const [addressId, setAddressId] = useState("1");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(timeSlots[0]);
  const [notes, setNotes] = useState("");
  const address =
    addresses.find((item) => item.id === addressId) ?? addresses[0];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <PageHeading />
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6">
            <AddressSection selected={addressId} onChange={setAddressId} />
            <ScheduleSection
              date={date}
              time={time}
              setDate={setDate}
              setTime={setTime}
            />
            <NotesSection notes={notes} setNotes={setNotes} />
          </div>
          <div className="space-y-6">
            <OrderSummary address={address} date={date} time={time} />
            <Button
              className="h-12 w-full bg-[#1557C0] text-base hover:bg-[#1049A5]"
              onClick={() =>
                toast.info(
                  "This is a presentation prototype. Pickup requests are not submitted yet.",
                )
              }
            >
              Request Pickup
            </Button>
            <p className="text-center text-xs text-gray-400">
              No payment is required at this stage.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
