import { useEffect, useRef } from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CarIcon } from "@/components/ui/car";
import type { CarIconHandle } from "@/components/ui/car";
import { CheckCircle2, Clock, MapPin, CalendarDays } from "lucide-react";

interface PickupDetails {
  address?: string;
  recipient?: string;
  phone?: string;
  date?: string;
  time?: string;
  notes?: string;
}

const steps = [
  "Menunggu Penjemputan Driver",
  "Laundry Sedang Menuju Outlet",
  "Laundry Telah Sampai Outlet",
  "Laundry Sedang Dicuci",
  "Laundry Sedang Disetrika",
  "Laundry Sedang Di Packing",
  "Menunggu Pembayaran",
  "Laundry Siap Diantar",
  "Laundry Sedang Dikirim Menuju Customer",
  "Laundry Telah Diterima Customer",
];

function OrderProgress() {
  return (
    <div className="space-y-0">
      {steps.map((step, index) => (
        <div key={step} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full ${
                index === 0
                  ? "bg-[#1557C0] text-white"
                  : "border-2 border-gray-200 bg-white text-gray-400"
              }`}
            >
              {index === 0 ? (
                <Clock className="h-4 w-4" />
              ) : (
                <span className="text-xs">{index + 1}</span>
              )}
            </div>
            {index !== steps.length - 1 && (
              <div className="h-9 w-0.5 bg-gray-200" />
            )}
          </div>
          <p
            className={`pt-1.5 text-sm ${
              index === 0 ? "font-semibold text-[#1557C0]" : "text-gray-400"
            }`}
          >
            {step}
            {index === 0 && (
              <span className="ml-2 rounded-full bg-blue-50 px-2 py-1 text-xs text-[#1557C0]">
                Current
              </span>
            )}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function OrderTrackingPage() {
  const { orderId } = useParams();
  const location = useLocation();
  const carRef = useRef<CarIconHandle>(null);
  const details = (location.state ?? {}) as PickupDetails;

  useEffect(() => {
    carRef.current?.startAnimation();
    return () => carRef.current?.stopAnimation();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 md:px-8">
        <Link
          to="/orders"
          className="text-sm font-medium text-[#1557C0] hover:underline"
        >
          ← Back to Orders
        </Link>

        <header className="mb-8 mt-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#1557C0]">
            Order Tracking
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#102B55]">
            Track Your Pickup
          </h1>
          <p className="mt-2 text-gray-500">
            Follow your laundry pickup and order progress.
          </p>
        </header>

        <section className="mb-6 rounded-2xl border bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-blue-50 text-[#1557C0]">
              <CarIcon ref={carRef} size={76} />
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1557C0]">
              PICKUP REQUEST RECEIVED
            </span>
            <h2 className="mt-4 text-xl font-bold text-[#102B55] md:text-2xl">
              Menunggu Penjemputan Driver
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-gray-500">
              Your pickup request has been received. Please wait while we
              arrange a driver to collect your laundry.
            </p>
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="mb-6 text-lg font-bold text-[#102B55]">
              Order Progress
            </h3>
            <OrderProgress />
          </section>

          <div className="space-y-6">
            <section className="rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-bold text-[#102B55]">
                Pickup Details
              </h3>
              <div className="mb-4">
                <p className="text-xs text-gray-500">Order Number</p>
                <p className="mt-1 font-semibold text-[#1557C0]">{orderId}</p>
              </div>
              <div className="mb-4 flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#1557C0]" />
                <div>
                  <p className="text-sm font-semibold text-[#102B55]">
                    Pickup Address
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {details.address || "Address details unavailable"}
                  </p>
                  {details.recipient && (
                    <p className="mt-1 text-sm text-gray-500">
                      {details.recipient} · {details.phone}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-3">
                <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-[#1557C0]" />
                <div>
                  <p className="text-sm font-semibold text-[#102B55]">
                    Pickup Schedule
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {details.date || "Date unavailable"}
                  </p>
                  <p className="text-sm text-gray-500">
                    {details.time || "Time unavailable"}
                  </p>
                </div>
              </div>
              {details.notes && (
                <div className="mt-4 border-t pt-4">
                  <p className="text-xs text-gray-500">Additional Notes</p>
                  <p className="mt-1 text-sm text-gray-700">{details.notes}</p>
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1557C0]" />
                <p className="text-sm leading-relaxed text-[#102B55]">
                  You can keep this page open to check your order status. The
                  status will update when connected to the order system.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
