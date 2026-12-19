
import './App.css'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrackingForm from './components/TrackingForm';
import FreightStrip from './components/FreightStrip';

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
