import { useState } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";

const initialForm = {
  name: "",
  designation: "",
  contactNumber: "",
  email: "",
  budgetRange: "",
  projectDescription: "",
};

const budgetOptions = [
  "Under $1,000 / mo",
  "$1,000 – $3,000 / mo",
  "$3,000 – $5,000 / mo",
  "$5,000 – $10,000 / mo",
  "$10,000+ / mo",
];

const inputClass =
  "w-full border-b border-white/30 bg-transparent pb-2.5 pt-1 text-sm text-white placeholder:text-blue-100/55 focus:border-white focus:outline-none transition-colors";

export default function FaqInquiryForm() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (error) setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const phone = form.contactNumber.trim();
    const email = form.email.trim();

    if (!phone) {
      setError("Please enter your contact number.");
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(initialForm);
    setError("");
    setSubmitted(false);
  };

  return (
    <div
      id="contact"
      className="relative overflow-hidden rounded-2xl border border-blue-400/25 bg-gradient-to-br from-[#062468] via-[#0a3ca8] to-[#0846c9] p-6 text-left shadow-[0_24px_60px_rgba(8,47,138,0.45)] sm:p-8"
    >
      <h3 className="text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
        Didn&apos;t Find What You Were Looking For?
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-blue-100/85">
        We&apos;ve got more answers waiting for you! If your question
        didn&apos;t make the list, don&apos;t hesitate to reach out.
      </p>

      {submitted ? (
        <div className="mt-8 rounded-xl border border-white/20 bg-white/10 p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-cyan-200" />
          <p className="mt-3 text-lg font-semibold text-white">
            Thanks! We&apos;ve received your inquiry.
          </p>
          <p className="mt-1.5 text-sm text-blue-100/85">
            Our team will review your details and get back to you shortly.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#06122e] transition-colors hover:bg-blue-50"
          >
            Send Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="faq-name"
                className="block text-xs font-medium text-white/90"
              >
                Name
              </label>
              <input
                id="faq-name"
                type="text"
                value={form.name}
                onChange={handleChange("name")}
                placeholder="Full Name"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="faq-designation"
                className="block text-xs font-medium text-white/90"
              >
                Designation
              </label>
              <input
                id="faq-designation"
                type="text"
                value={form.designation}
                onChange={handleChange("designation")}
                placeholder="Enter Your Designation"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="faq-phone"
                className="block text-xs font-medium text-white/90"
              >
                Contact Number
              </label>
              <input
                id="faq-phone"
                type="tel"
                required
                value={form.contactNumber}
                onChange={handleChange("contactNumber")}
                placeholder="Enter Your Number*"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="faq-email"
                className="block text-xs font-medium text-white/90"
              >
                Email
              </label>
              <input
                id="faq-email"
                type="email"
                required
                value={form.email}
                onChange={handleChange("email")}
                placeholder="Enter Your Email Address*"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="faq-budget"
              className="block text-xs font-medium text-white/90"
            >
              Budget Range
            </label>
            <div className="relative">
              <select
                id="faq-budget"
                value={form.budgetRange}
                onChange={handleChange("budgetRange")}
                className={`${inputClass} appearance-none pr-8 ${
                  form.budgetRange ? "text-white" : "text-blue-100/55"
                }`}
              >
                <option value="" className="bg-[#082466] text-slate-300">
                  Select a Budget Range
                </option>
                {budgetOptions.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-[#082466] text-white"
                  >
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-white/80"
              />
            </div>
          </div>

          <div>
            <label htmlFor="faq-project" className="sr-only">
              Describe Your Project
            </label>
            <textarea
              id="faq-project"
              rows={2}
              value={form.projectDescription}
              onChange={handleChange("projectDescription")}
              placeholder="Describe Your Project"
              className={`${inputClass} resize-y`}
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-amber-200">
              {error}
            </p>
          )}

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white px-9 py-3 text-sm font-semibold text-[#06122e] shadow-[0_10px_25px_rgba(2,6,23,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Submit
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
