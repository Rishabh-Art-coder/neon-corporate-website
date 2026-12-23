import { useState } from "react";
import { isValidEmail } from "@/utils/validators.js";

export function useNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    if (status) setStatus(null);
  };

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (!isValidEmail(email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setStatus({
      type: "success",
      message: "Subscribed in demo preview. No backend email was sent.",
    });
    setEmail("");
  };

  return {
    email,
    status,
    handleEmailChange,
    handleSubscribe,
  };
}
