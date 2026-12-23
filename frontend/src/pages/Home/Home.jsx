import Hero from "./sections/Hero/Hero";
import TrackingForm from "./sections/Hero/TrackingForm";
import FreightStrip from "./sections/Hero/FreightStrip";
import Services from "./sections/Services/Services";
import ProductPortfolio from "./sections/ProductPortfolio/ProductPortfolio";
import Procurement from "./sections/Procurement/Procurement";
import Compliance from "./sections/Compliance/Compliance";
import Quality from "./sections/Quality/Quality";
import SupplyChain from "./sections/SupplyChain/SupplyChain";
import HowItWorks from "./sections/HowItWorks/HowItWorks";
import Warehouse from "./sections/Warehouse/Warehouse";
import GlobalNetwork from "./sections/GlobalNetwork/GlobalNetwork";
import WhyChoose from "./sections/WhyChoose/WhyChoose";
import Testimonials from "./sections/Testimonials/Testimonials";
import CtaBanner from "./sections/CtaBanner/CtaBanner";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrackingForm />
      <FreightStrip />
      <Services />
      <ProductPortfolio />
      <Procurement />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-14 sm:px-6 lg:px-8 xl:grid-cols-2">
        <Compliance />
        <Quality />
      </div>
      <SupplyChain />
      <HowItWorks />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10 lg:px-8">
        <Warehouse />
        <GlobalNetwork />
      </div>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <WhyChoose />
        <Testimonials />
      </div>
      <CtaBanner />
    </main>
  );
}
