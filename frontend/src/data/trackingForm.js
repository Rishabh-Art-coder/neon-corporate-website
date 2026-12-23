export const trackingTabs = [
  "Track Shipment",
  "Request Quote",
  "Trade Enquiry",
];

export const trackingFields = {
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

export const trackingButtonText = {
  "Track Shipment": "Track Now",
  "Request Quote": "Search & Get Rates",
  "Trade Enquiry": "Send Enquiry",
};

export const transportModes = [
  "Sea Freight",
  "Air Freight",
  "Land Transportation",
  "Rail Logistics",
  "Express Cargo",
];
