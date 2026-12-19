
import './App.css'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrackingForm from './Pages/Home/sections/HeroSection/TrackingForm';
import FreightStrip from './Pages/Home/sections/HeroSection/FreightStrip';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrackingForm />
        <FreightStrip />
      </main>
    </>
  );
}
