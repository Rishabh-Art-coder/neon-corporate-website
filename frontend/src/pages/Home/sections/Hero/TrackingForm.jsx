import { useState } from "react";

const tabs = ["Track Shipment", "Request Quote", "Trade Enquiry"];

const field = {
  "Track Shipment": [
    { name: "tracking", placeholder: "B/L or Container Number", required: true },
    { name: "origin", placeholder: "Origin Country" },
    { name: "destination", placeholder: "Destination Country" },
  ],
  "Request Quote": [
    { name: "origin", placeholder: "Origin Country", required: true },
    { name: "destination", placeholder: "Destination Country", required: true },
    { name: "cargo", placeholder: "Cargo Type" },
  ],
  "Trade Enquiry": [
    { name: "product", placeholder: "Product Name", required: true },
    { name: "quantity", placeholder: "Quantity" },
    { name: "email", placeholder: "Email", type: "email", required: true },
  ],
};

const buttonText = {
  "Track Shipment": "Track Now",
  "Request Quote": "Search & Get Rates",
  "Trade Enquiry": "Send Enquiry",
};

const inputClass =
  "w-full rounded-md border border-white/15 bg-navy/60 px-3 py-2.5 text-sm text-white placeholder-gray-400 outline-none focus:border-neon";
export default function TrackingForm() {


  // export default function TrackingForm() {
  const [active, setActive] = useState(tabs[0]);
  const [message, setMessage] = useState("");

  const switchTab = (tab) => {
    setActive(tab);
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    console.log(active, data);
    setMessage(`${active}: request received. (Demo)`);
    e.target.reset();
  };
  return (
    <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-white/15 bg-card/90 p-5 backdrop-blur">
        <h2 className="text-lg font-semibold">Track Shipment &amp; Trade Enquiry</h2>

        {/* Tabs */}
        <div
          role="tablist"
          className="mt-3 flex gap-4 overflow-x-auto whitespace-nowrap border-b border-white/10 text-sm sm:gap-6"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={active === tab}
              onClick={() => switchTab(tab)}
              className={`shrink-0 border-b-2 px-1 pb-2 transition ${active === tab
                ? "border-neon font-semibold text-neon"
                : "border-transparent text-gray-400 hover:text-white"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Form */}
        <form
          key={active}
          onSubmit={handleSubmit}
          className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-5"
        >
          {field[active].map((f) => (
            <input
              key={f.name}
              name={f.name}
              type={f.type || "text"}
              placeholder={f.placeholder}
              required={f.required}
              className={inputClass}
            />
          ))}

          <select name="mode" defaultValue="" className={inputClass}>
            <option value="" disabled>Transport Mode</option>
            <option>Sea Freight</option>
            <option>Air Freight</option>
            <option>Land Transportation</option>
            <option>Rail Logistics</option>
            <option>Express Cargo</option>
          </select>

          <button
            type="submit"
            className="rounded-md bg-neon px-4 py-2.5 text-sm font-semibold text-navy shadow-lg shadow-neon/30 md:col-span-2 lg:col-span-1"
          >
            {buttonText[active]}
          </button>
        </form>

        {message && <p className="mt-3 text-sm text-neon">{message}</p>}
      </div>
    </section>
  )
}