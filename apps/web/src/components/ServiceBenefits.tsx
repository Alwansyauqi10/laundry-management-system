import { PackageCheck, Sparkles, Truck, UserRound } from "lucide-react";

const features = [
  {
    icon: PackageCheck,
    title: "Pickup at Home",
    description: "Pickup scheduled at your convenience",
  },
  {
    icon: Sparkles,
    title: "Professional Care",
    description: "Clean, fresh, and hygienic laundry",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Delivered straight to your doorstep",
  },
  {
    icon: UserRound,
    title: "Order Tracking",
    description: "Track your laundry in real time",
  },
];

function ServiceBenefits() {
  return (
    <section className="border-t border-gray-100 bg-blue-100">
      <div className="mx-auto grid w-full grid-cols-2 gap-y-8 px-4 py-8 md:container md:grid-cols-4 md:divide-x md:divide-gray-100 md:px-6">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="flex flex-col items-center px-3 py-2 text-center md:px-4"
            >
              <Icon
                size={28}
                className="mb-3 text-[#1557C0] md:mb-4 md:h-9 md:w-9"
                strokeWidth={2}
              />

              <h3 className="text-sm font-bold text-gray-900 md:text-base">
                {feature.title}
              </h3>

              <p className="mt-2 max-w-[180px] text-xs leading-5 text-gray-500 md:max-w-none md:text-sm">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ServiceBenefits;
