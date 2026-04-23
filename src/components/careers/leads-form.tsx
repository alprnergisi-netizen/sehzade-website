"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type EnquiryType =
  | "catering"
  | "group-booking"
  | "corporate"
  | "general"
  | "";

const ENQUIRY_TYPES: { value: EnquiryType; label: string }[] = [
  { value: "catering", label: "Catering for an Event" },
  { value: "group-booking", label: "Group Booking (10+ people)" },
  { value: "corporate", label: "Corporate / Bulk Order" },
  { value: "general", label: "General Enquiry" },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  enquiryType: EnquiryType;
  guests: string;
  date: string;
  message: string;
}

const EMPTY: FormState = {
  name: "",
  email: "",
  phone: "",
  enquiryType: "",
  guests: "",
  date: "",
  message: "",
};

export function LeadsForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const needsGuestsDate =
    form.enquiryType === "catering" ||
    form.enquiryType === "group-booking" ||
    form.enquiryType === "corporate";

  function validate(): boolean {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "A valid email is required";
    if (!form.enquiryType) next.enquiryType = "Please select an enquiry type";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const typeLabel =
      ENQUIRY_TYPES.find((t) => t.value === form.enquiryType)?.label ?? form.enquiryType;

    const bodyLines = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "—"}`,
      `Enquiry Type: ${typeLabel}`,
      needsGuestsDate && form.guests ? `Guests: ${form.guests}` : null,
      needsGuestsDate && form.date ? `Preferred Date: ${form.date}` : null,
      form.message ? `\nMessage:\n${form.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const subject = encodeURIComponent(`Website Enquiry — ${typeLabel} (${form.name})`);
    const body = encodeURIComponent(bodyLines);
    window.location.href = `mailto:info@sehzade.com.au?subject=${subject}&body=${body}`;

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-5">
          <CheckCircle className="w-8 h-8 text-green-600" aria-hidden="true" />
        </div>
        <h3 className="font-playfair text-2xl font-bold text-dark mb-2">
          Thanks, {form.name.split(" ")[0]}!
        </h3>
        <p className="text-warm-gray text-sm max-w-sm">
          Your email client should have opened with your enquiry pre-filled. If
          not,{" "}
          <a
            href="mailto:info@sehzade.com.au"
            className="text-crimson underline"
          >
            email us directly
          </a>
          .
        </p>
        <button
          onClick={() => {
            setForm(EMPTY);
            setSubmitted(false);
          }}
          className="mt-8 text-sm text-warm-gray hover:text-dark underline transition-colors"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-dark mb-1.5"
          >
            Full Name <span className="text-crimson">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Ahmed Al-Rashid"
            className={cn(
              "w-full px-4 py-3 min-h-12 rounded-xl border bg-white text-sm text-dark placeholder:text-warm-gray/50 focus:outline-none focus:ring-2 focus:ring-gold/40 transition-all",
              errors.name ? "border-crimson" : "border-gold/25 focus:border-gold/40"
            )}
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-required="true"
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-xs text-crimson" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-dark mb-1.5"
          >
            Email Address <span className="text-crimson">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={cn(
              "w-full px-4 py-3 min-h-12 rounded-xl border bg-white text-sm text-dark placeholder:text-warm-gray/50 focus:outline-none focus:ring-2 focus:ring-gold/40 transition-all",
              errors.email ? "border-crimson" : "border-gold/25 focus:border-gold/40"
            )}
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-required="true"
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-crimson" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Phone + Enquiry Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-dark mb-1.5"
          >
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="04xx xxx xxx"
            className="w-full px-4 py-3 rounded-xl border border-gold/25 bg-white text-sm text-dark placeholder:text-warm-gray/50 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/40 transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="enquiryType"
            className="block text-sm font-semibold text-dark mb-1.5"
          >
            Type of Enquiry <span className="text-crimson">*</span>
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            value={form.enquiryType}
            onChange={handleChange}
            className={cn(
              "w-full px-4 py-3 rounded-xl border bg-white text-sm text-dark focus:outline-none focus:ring-2 focus:ring-gold/40 transition-all appearance-none",
              errors.enquiryType ? "border-crimson" : "border-gold/25 focus:border-gold/40",
              !form.enquiryType && "text-warm-gray/50"
            )}
            aria-describedby={errors.enquiryType ? "enquiry-error" : undefined}
            aria-required="true"
          >
            <option value="" disabled>
              Select one…
            </option>
            {ENQUIRY_TYPES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {errors.enquiryType && (
            <p id="enquiry-error" className="mt-1 text-xs text-crimson" role="alert">
              {errors.enquiryType}
            </p>
          )}
        </div>
      </div>

      {/* Guests + Date — only for relevant enquiry types */}
      {needsGuestsDate && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="guests"
              className="block text-sm font-semibold text-dark mb-1.5"
            >
              Number of Guests
            </label>
            <input
              id="guests"
              name="guests"
              type="number"
              min="1"
              value={form.guests}
              onChange={handleChange}
              placeholder="e.g. 40"
              className="w-full px-4 py-3 rounded-xl border border-gold/25 bg-white text-sm text-dark placeholder:text-warm-gray/50 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/40 transition-all"
            />
          </div>
          <div>
            <label
              htmlFor="date"
              className="block text-sm font-semibold text-dark mb-1.5"
            >
              Preferred Date
            </label>
            <input
              id="date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              className="w-full px-4 py-3 rounded-xl border border-gold/25 bg-white text-sm text-dark focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/40 transition-all"
            />
          </div>
        </div>
      )}

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-dark mb-1.5"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us more about what you're looking for…"
          className="w-full px-4 py-3 rounded-xl border border-gold/25 bg-white text-sm text-dark placeholder:text-warm-gray/50 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/40 transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-crimson text-white font-semibold hover:bg-crimson-light transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        Send Enquiry
      </button>
    </form>
  );
}
