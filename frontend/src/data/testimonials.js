import {
  FiCheckCircle,
  FiGlobe,
  FiMessageSquare,
  FiUsers,
} from "react-icons/fi";

export const testimonialsNote =
  "Verified reviews will be published here only as approved client feedback becomes available.";

export const testimonials = [
  {
    id: "client-testimonials",
    icon: FiMessageSquare,
    title: "Client Testimonials",
    description:
      "Direct importer and exporter reviews will be featured here after verified trade engagements.",
    status: "Verified Reviews Only",
  },
  {
    id: "partner-feedback",
    icon: FiUsers,
    title: "Business Partner Feedback",
    description:
      "Partner reflections on supplier coordination, communication clarity, and documentation support.",
    status: "Pending Approved Entries",
  },
  {
    id: "customer-experiences",
    icon: FiGlobe,
    title: "Customer Experiences",
    description:
      "Real shipment and sourcing experiences shared with explicit permission from business clients.",
    status: "Published Upon Approval",
  },
  {
    id: "share-feedback",
    icon: FiCheckCircle,
    title: "Verified Review Policy",
    description:
      "We do not display unverified ratings or placeholder quotes. Authentic partner stories are added after completion.",
    status: "Transparency Standard",
  },
];
