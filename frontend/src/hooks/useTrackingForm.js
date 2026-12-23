import { useState } from "react";
import { trackingFields } from "@/data/trackingForm.js";

export function useTrackingForm(initialTab) {
  const [active, setActive] = useState(initialTab);
  const [status, setStatus] = useState(null);

  const switchTab = (tab) => {
    setActive(tab);
    setStatus(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    const missingRequired = trackingFields[active].some((field) => {
      if (!field.required) return false;
      return String(formData.get(field.name) ?? "").trim() === "";
    });

    if (missingRequired) {
      setStatus({
        type: "error",
        text: "Please fill in all required fields.",
      });
      return;
    }

    setStatus({
      type: "success",
      text: `${active}: request received. (Demo)`,
    });
    event.target.reset();
  };

  return {
    active,
    status,
    switchTab,
    handleSubmit,
  };
}
