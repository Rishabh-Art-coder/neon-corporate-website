import Hero from "./sections/Hero/Hero";
import TrackingForm from "./sections/Hero/TrackingForm";
import FreightStrip from "./sections/Hero/FreightStrip";
import Services from "./sections/Services/Services";
import ProductPortfolio from "./sections/ProductsPortfolio/ProductPortfolio";
import Procurement from "./sections/Procurement/Procurement";
import Compliance from "./sections/Compliance/Compliance";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrackingForm />
      <FreightStrip />
      <Services />
      <ProductPortfolio />
      <Procurement />
      <Compliance />
    </main>
  );
}
