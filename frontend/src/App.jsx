
import './App.css'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrackingForm from './components/TrackingForm';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrackingForm />
      </main>
    </>
  );
}
