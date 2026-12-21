import {
  FaFileAlt, FaShieldAlt, FaSearch, FaUserShield,
  FaClipboardCheck, FaBoxOpen, FaFileSignature, FaCertificate,
} from "react-icons/fa";

export const documentation = [
  {
    icon: FaFileAlt,
    title: "Trade Documentation",
    items: [
      "Commercial Invoice",
      "Packing List",
      "Certificate of Origin",
      "Bill of Lading / Airway Bill",
      "Export & Import Documentation",
    ],
  },
  {
    icon: FaShieldAlt,
    title: "Customs & Trade Compliance",
    items: [
      "Customs Clearance Coordination",
      "Import/Export Regulations",
      "HS Code Classification Support",
      "Duties & Tax Information",
    ],
  },
];

export const quality = [
  { icon: FaSearch, title: "Product Quality Inspection" },
  { icon: FaUserShield, title: "Supplier Quality Verification" },
  { icon: FaClipboardCheck, title: "Product Specification Checks" },
  { icon: FaBoxOpen, title: "Packaging Standards" },
  { icon: FaFileSignature, title: "Pre-shipment Inspection" },
  { icon: FaCertificate, title: "Quality Documentation" },
];