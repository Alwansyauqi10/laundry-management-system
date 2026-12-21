import AffordablePricing from "@/components/AffordablePricing";
import Footer from "@/components/Footer";
import HowLaundrixHelps from "@/components/HowLaundrixHelps";
import Jumbotron from "@/components/Jumbotron";
import Navbar from "@/components/Navbar";
import QualityPromise from "@/components/QualityPromises";
import ServiceBenefits from "@/components/ServiceBenefits";

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <Jumbotron />

      <ServiceBenefits />

      <HowLaundrixHelps />

      <QualityPromise />

      <AffordablePricing />

      <Footer />
    </div>
  );
}

export default Home;
