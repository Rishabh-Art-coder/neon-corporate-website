import { useState } from "react";

export function useTrackingForm(initialTab) {
  const [active, setActive] = useState(initialTab);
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

  return {
    active,
    message,
    switchTab,
    handleSubmit,
  };
}
