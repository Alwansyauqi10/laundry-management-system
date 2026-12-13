import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Package, Store } from "lucide-react";
import { Link } from "react-router-dom";

function PickupRequestCard() {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-lg bg-blue-50 p-3 text-[#1557C0]">
          <Store size={22} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-[#102B55]">Select Outlet</h2>
          <p className="text-sm text-gray-500">Your nearest laundry outlet</p>
        </div>
      </div>

      <div className="rounded-lg bg-blue-50/60 p-5">
        <h3 className="font-bold text-[#102B55]">Laundrix Outlet - Dago</h3>
        <p className="mt-1 text-sm text-gray-500">Jl. Ir. H. Juanda, Bandung</p>

        <div className="mt-4 flex items-center gap-2 text-sm text-[#1557C0]">
          <MapPin size={18} />
          <span className="font-semibold">2.4 km away</span>
          <span className="text-gray-500">from your saved address</span>
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="pickup-notes"
          className="mb-2 block text-sm font-semibold text-[#102B55]"
        >
          Additional Notes
          <span className="ml-1 font-normal text-gray-400">(Optional)</span>
        </label>
        <Textarea
          id="pickup-notes"
          placeholder="Write any special pickup instructions..."
          className="min-h-28 resize-none"
        />
      </div>

      <Button
        asChild
        className="mt-5 w-full bg-[#1557C0] py-6 text-white hover:bg-[#1049A5]"
      >
        <Link to="/">Request Pickup</Link>
      </Button>
    </section>
  );
}

function OrderHistory() {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-lg font-bold text-[#102B55]">My Orders</h2>

      <div className="flex flex-col items-center py-10 text-center">
        <div className="mb-4 rounded-full bg-blue-50 p-4 text-[#1557C0]">
          <Package size={30} />
        </div>
        <h3 className="font-semibold text-[#102B55]">No orders yet</h3>
        <p className="mt-1 max-w-sm text-sm text-gray-500">
          Your pickup requests and order history will appear here.
        </p>
      </div>
    </section>
  );
}

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="container mx-auto max-w-5xl px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-[#102B55]">My Orders</h1>
          <p className="mt-2 text-gray-500">
            Arrange your laundry pickup with Laundrix.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <PickupRequestCard />
          <OrderHistory />
        </div>
      </main>

      <Footer />
    </div>
  );
}
