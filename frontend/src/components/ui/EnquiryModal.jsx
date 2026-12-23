import { FiCheckCircle, FiX } from "react-icons/fi";
import { enquiryTypes } from "@/data/enquiryModal.js";

const inputClass =
  "w-full rounded-md border border-white/15 bg-navy/80 px-3.5 py-2.5 text-sm text-white placeholder-gray-400 outline-none transition focus:border-neon focus:ring-1 focus:ring-neon/40";

export default function EnquiryModal({
  isOpen,
  activeType,
  currentType,
  form,
  status,
  onClose,
  onSelectType,
  onChange,
  onSubmit,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-neon/35 bg-card p-6 shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry modal"
          className="absolute top-4 right-4 rounded-md p-1.5 text-gray-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-neon"
        >
          <FiX aria-hidden="true" className="text-xl" />
        </button>

        {/* Header */}
        <div className="pr-8">
          <h2 id="enquiry-modal-title" className="text-xl font-bold text-white">
            {currentType.title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-gray-300">
            {currentType.subtitle}
          </p>
        </div>

        {/* Type switcher */}
        <div
          role="tablist"
          aria-label="Enquiry type"
          className="mt-5 flex flex-wrap gap-2"
        >
          {enquiryTypes.map((type) => {
            const isSelected = type.id === activeType;
            return (
              <button
                key={type.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectType(type.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-neon ${
                  isSelected
                    ? "border-neon bg-neon text-navy shadow-[0_0_14px_rgba(34,228,245,0.45)]"
                    : "border-white/15 bg-white/5 text-gray-300 hover:border-neon/50 hover:text-white"
                }`}
              >
                {type.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Success state */}
        {status?.type === "success" ? (
          <div className="mt-6 rounded-xl border border-neon/35 bg-navy/70 p-6 text-center">
            <FiCheckCircle
              aria-hidden="true"
              className="mx-auto text-4xl text-neon"
            />
            <h3 className="mt-3 text-base font-semibold text-white">
              Request Received
            </h3>
            <p
              role="status"
              className="mt-2 text-xs leading-relaxed text-gray-300"
            >
              {status.message}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 rounded-md bg-neon px-5 py-2 text-sm font-semibold text-navy transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enquiry-full-name"
                  className="mb-1.5 block text-xs font-medium text-gray-200"
                >
                  Full Name *
                </label>
                <input
                  id="enquiry-full-name"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={onChange}
                  placeholder="Enter your name"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-company"
                  className="mb-1.5 block text-xs font-medium text-gray-200"
                >
                  Company Name
                </label>
                <input
                  id="enquiry-company"
                  name="company"
                  type="text"
                  value={form.company}
                  onChange={onChange}
                  placeholder="Optional"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-email"
                className="mb-1.5 block text-xs font-medium text-gray-200"
              >
                Business Email *
              </label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="you@company.com"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-details"
                className="mb-1.5 block text-xs font-medium text-gray-200"
              >
                Requirements / Message *
              </label>
              <textarea
                id="enquiry-details"
                name="details"
                rows={4}
                value={form.details}
                onChange={onChange}
                placeholder={currentType.placeholder}
                required
                className={`${inputClass} resize-none`}
              />
            </div>

            {status?.type === "error" && (
              <p role="alert" className="text-xs text-rose-400">
                {status.message}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-md bg-neon px-5 py-2.5 text-sm font-semibold text-navy shadow-[0_0_20px_rgba(34,228,245,0.4)] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
            >
              {currentType.submitLabel}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
