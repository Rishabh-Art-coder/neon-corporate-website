import { useCallback, useEffect, useState } from "react";
import { enquiryTypes, initialEnquiryForm } from "@/data/enquiryModal.js";
import { isValidEmail } from "@/utils/validators.js";

const validTypeIds = new Set(enquiryTypes.map((type) => type.id));

export function useEnquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeType, setActiveType] = useState(enquiryTypes[0].id);
  const [form, setForm] = useState(initialEnquiryForm);
  const [status, setStatus] = useState(null);

  const openModal = useCallback((type = enquiryTypes[0].id) => {
    setActiveType(validTypeIds.has(type) ? type : enquiryTypes[0].id);
    setStatus(null);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setStatus(null);
    setForm(initialEnquiryForm);
  }, []);

  const selectType = (type) => {
    setActiveType(type);
    setStatus(null);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status?.type === "error") setStatus(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.fullName.trim() || !form.details.trim()) {
      setStatus({
        type: "error",
        message: "Please fill in your name and enquiry details.",
      });
      return;
    }

    if (!isValidEmail(form.email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid business email address.",
      });
      return;
    }

    setStatus({
      type: "success",
      message:
        "Your enquiry has been recorded in this demo preview. No backend submission was sent.",
    });
    setForm(initialEnquiryForm);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeModal]);

  const currentType =
    enquiryTypes.find((type) => type.id === activeType) ?? enquiryTypes[0];

  return {
    isOpen,
    activeType,
    currentType,
    form,
    status,
    openModal,
    closeModal,
    selectType,
    handleChange,
    handleSubmit,
  };
}
