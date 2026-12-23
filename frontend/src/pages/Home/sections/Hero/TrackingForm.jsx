import { useState } from "react";

const tabs = ["Track Shipment", "Request Quote", "Trade Enquiry"];

const field = {
  "Track Shipment": [
    {
      name: "tracking",
      placeholder: "B/L or Container Number",
      required: true,
    },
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

const transportModes = [
  "Sea Freight",
  "Air Freight",
  "Land Transportation",
  "Rail Logistics",
  "Express Cargo",
];

const inputClass =
  "w-full rounded-md border border-white/15 bg-navy/70 px-3.5 py-2.5 text-sm text-white placeholder-gray-400 outline-none transition focus:border-neon focus:ring-1 focus:ring-neon/40";

const tabSlug = (tab) => tab.toLowerCase().replaceAll(" ", "-");

export default function TrackingForm() {
  const [active, setActive] = useState(tabs[0]);
  const [message, setMessage] = useState("");

  const switchTab = (tab) => {
    setActive(tab);
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    console.log(active, data);
    setMessage(`${active}: request received. (Demo)`);
    event.target.reset();
  };

  const activeSlug = tabSlug(active);

  return (
    <section id="tracking" className="container-shell relative z-10 -mt-12">
      <div className="rounded-xl border border-white/15 bg-card/90 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur sm:p-6">
        <h2 className="text-lg font-semibold">
          Track Shipment &amp; Trade Enquiry
        </h2>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Shipment and enquiry options"
          className="mt-3 flex gap-4 overflow-x-auto border-b border-white/10 text-sm whitespace-nowrap sm:gap-6"
        >
          {tabs.map((tab) => {
            const slug = tabSlug(tab);
            const isSelected = active === tab;
            return (
              <button
                key={tab}
                id={`tab-${slug}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${slug}`}
                onClick={() => switchTab(tab)}
                className={`shrink-0 border-b-2 px-1 pb-2.5 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon ${
                  isSelected
                    ? "border-neon font-semibold text-neon"
                    : "border-transparent text-gray-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Form panel */}
        <form
          id={`panel-${activeSlug}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeSlug}`}
          key={active}
          onSubmit={handleSubmit}
          className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-5"
        >
          {field[active].map((item) => {
            const inputId = `${activeSlug}-${item.name}`;
            return (
              <div key={item.name} className="min-w-0">
                <label htmlFor={inputId} className="sr-only">
                  {item.placeholder}
                </label>
                <input
                  id={inputId}
                  name={item.name}
                  type={item.type || "text"}
                  placeholder={item.placeholder}
                  required={item.required}
                  className={inputClass}
                />
              </div>
            );
          })}

          <div className="min-w-0">
            <label htmlFor={`${activeSlug}-mode`} className="sr-only">
              Transport Mode
            </label>
            <select
              id={`${activeSlug}-mode`}
              name="mode"
              defaultValue=""
              className={inputClass}
            >
              <option value="" disabled className="bg-card text-gray-400">
                Transport Mode
              </option>
              {transportModes.map((mode) => (
                <option key={mode} value={mode} className="bg-card text-white">
                  {mode}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="rounded-md bg-neon px-4 py-2.5 text-sm font-semibold text-navy shadow-lg shadow-neon/35 transition hover:-translate-y-0.5 hover:shadow-neon/60 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon md:col-span-2 lg:col-span-1"
          >
            {buttonText[active]}
          </button>
        </form>

        {message && (
          <p role="status" className="mt-3 text-sm text-neon">
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
