import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  CalendarCheck,
  Truck,
  WashingMachine,
  PackageCheck,
  ArrowRight,
} from "lucide-react";

function HowLaundrixHelps() {
  const steps = [
    {
      number: "01",
      title: "Book a Pickup",
      description: "Choose your saved address and preferred pickup schedule.",
      icon: CalendarCheck,
    },
    {
      number: "02",
      title: "We Collect",
      description:
        "Our driver collects your laundry directly from your doorstep.",
      icon: Truck,
    },
    {
      number: "03",
      title: "We Clean",
      description:
        "Your laundry is professionally washed, ironed, and prepared.",
      icon: WashingMachine,
    },
    {
      number: "04",
      title: "Delivered Home",
      description:
        "Receive your freshly cleaned laundry right at your doorstep.",
      icon: PackageCheck,
    },
  ];

  return (
    <section className="w-full bg-white px-6 py-20 sm:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#1557C0]">
            A Simpler Laundry Experience
          </p>

          <h2 className="text-4xl font-extrabold leading-tight text-[#102B55] sm:text-5xl">
            How Laundrix
            <span className="text-[#1557C0]"> Helps You.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            From pickup to delivery, we make taking care of your laundry simple,
            convenient, and hassle-free.
          </p>
        </div>

        {/* Process Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group rounded-2xl border border-blue-100 bg-[#F8FAFF] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-[#1557C0] transition-colors group-hover:bg-[#1557C0] group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <span className="text-3xl font-extrabold text-blue-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#102B55]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <Button
            asChild
            className="rounded-full bg-[#1557C0] px-7 py-6 text-white hover:bg-[#1049A5]"
          >
            <Link to="/how-it-works">
              Discover How It Works
              <ArrowRight size={18} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default HowLaundrixHelps;
