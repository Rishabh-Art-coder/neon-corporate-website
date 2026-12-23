export const enquiryTypes = [
  {
    id: "quote",
    tabLabel: "Business Quote",
    title: "Request a Business Quote",
    subtitle:
      "Share your shipment or sourcing requirements to receive a tailored quotation.",
    submitLabel: "Submit Quote Request",
    placeholder:
      "Product category, estimated volume, origin & destination ports...",
  },
  {
    id: "partner",
    tabLabel: "Partnership",
    title: "Become a Business Partner",
    subtitle:
      "Connect with Neon Corporate as a buyer, supplier, or logistics partner.",
    submitLabel: "Submit Partnership Request",
    placeholder:
      "Your business focus, regions covered, and partnership goals...",
  },
  {
    id: "enquiry",
    tabLabel: "Import / Export",
    title: "Submit Import / Export Enquiry",
    subtitle:
      "Send trade, documentation, or customs enquiries to our coordination team.",
    submitLabel: "Send Enquiry",
    placeholder:
      "Describe the import/export requirement or compliance question...",
  },
];

export const initialEnquiryForm = {
  fullName: "",
  company: "",
  email: "",
  details: "",
};
