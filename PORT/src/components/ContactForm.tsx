import React, { useState } from "react";
import { AlertCircle, CheckCircle, Mail, MessageSquare, Phone, Send, User } from "lucide-react";
import { Link } from "react-router-dom";
import { getApiUrl } from "../utils/api";

interface ContactFormProps {
  headingAs?: "h1" | "h2";
}

export default function ContactForm({ headingAs = "h1" }: ContactFormProps) {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    website: "",
  });

  const Heading = headingAs;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { [key: string]: string } = {};

    if (!form.name || form.name.trim().length < 2) {
      newErrors.name = "Please enter a valid name (min 2 characters)";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email || !emailRegex.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (form.phone) {
      const phoneRegex = /^[+]?[\d\s\-()]{10,15}$/;
      if (!phoneRegex.test(form.phone)) {
        newErrors.phone = "Please enter a valid phone number (10-15 digits)";
      }
    }

    if (!form.message || form.message.trim().length < 10) {
      newErrors.message = "Please enter a valid message (min 10 characters)";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setError("");
    setLoading(true);

    try {
      const response = await fetch(getApiUrl("/api/contact"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      const contentType = response.headers.get("content-type");
      const isJson = contentType && contentType.includes("application/json");

      let data: Record<string, unknown> = {};

      if (isJson) {
        data = await response.json();
      } else {
        setError(`Server error (${response.status}). Please try again later.`);
        setLoading(false);
        return;
      }

      if (response.ok && data.success) {
        setSuccess(true);
        setForm({ name: "", phone: "", email: "", message: "", website: "" });
      } else if (data.errors && typeof data.errors === "object") {
        const backendErrors: { [key: string]: string } = {};
        Object.entries(data.errors).forEach(([key, value]) => {
          backendErrors[key] = Array.isArray(value) ? String(value[0]) : String(value);
        });
        setErrors(backendErrors);
      } else {
        setError(
          (typeof data.message === "string" && data.message) ||
            (typeof data.error === "string" && data.error) ||
            "Failed to send message. Please try again."
        );
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <section id="contact" className="py-14 md:py-20">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#E5E7EB] bg-white p-8 text-center">
          <CheckCircle size={40} className="mx-auto mb-4 text-[#047857]" aria-hidden="true" />
          <Heading className="mb-2 font-display text-2xl font-bold text-[#111827]">
            Message Sent
          </Heading>
          <p className="mb-6 text-sm leading-relaxed text-[#52525B]">
            Thank you for reaching out. Your message has been received and I will reply shortly.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setSuccess(false)}
              className="rounded-lg bg-[#C2410C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412]"
            >
              Send Another Message
            </button>
            <Link
              to="/"
              className="rounded-lg border border-[#E5E7EB] bg-[#FAFAF9] px-4 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-14 md:py-20">
      <div className="mx-auto max-w-2xl rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
        <p className="mb-1 font-mono text-xs font-medium uppercase tracking-wider text-[#C2410C]">
          Contact
        </p>
        <Heading className="mb-2 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
          Get In Touch
        </Heading>
        <p className="mb-6 text-sm leading-relaxed text-[#52525B]">
          Fill in the form below and I will get back to you soon.
        </p>

        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
          >
            <AlertCircle className="mt-0.5 flex-shrink-0 text-red-600" size={18} />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Honeypot field for spam protection */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block font-mono text-xs font-medium uppercase tracking-wider text-[#52525B]"
              >
                Full Name *
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-3.5 text-[#52525B]" aria-hidden="true" />
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={`w-full rounded-lg border bg-[#FAFAF9] py-2.5 pl-10 pr-3.5 text-sm text-[#111827] transition-colors focus:bg-white focus:outline-none ${
                    errors.name
                      ? "border-red-500 focus:border-red-600"
                      : "border-[#E5E7EB] focus:border-[#1D4ED8]"
                  }`}
                />
              </div>
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="mb-1.5 block font-mono text-xs font-medium uppercase tracking-wider text-[#52525B]"
              >
                Phone (Optional)
              </label>
              <div className="relative">
                <Phone size={16} className="absolute left-3.5 top-3.5 text-[#52525B]" aria-hidden="true" />
                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 9876543210"
                  className={`w-full rounded-lg border bg-[#FAFAF9] py-2.5 pl-10 pr-3.5 text-sm text-[#111827] transition-colors focus:bg-white focus:outline-none ${
                    errors.phone
                      ? "border-red-500 focus:border-red-600"
                      : "border-[#E5E7EB] focus:border-[#1D4ED8]"
                  }`}
                />
              </div>
              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block font-mono text-xs font-medium uppercase tracking-wider text-[#52525B]"
            >
              Email Address *
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-3.5 text-[#52525B]" aria-hidden="true" />
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className={`w-full rounded-lg border bg-[#FAFAF9] py-2.5 pl-10 pr-3.5 text-sm text-[#111827] transition-colors focus:bg-white focus:outline-none ${
                  errors.email
                    ? "border-red-500 focus:border-red-600"
                    : "border-[#E5E7EB] focus:border-[#1D4ED8]"
                }`}
              />
            </div>
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block font-mono text-xs font-medium uppercase tracking-wider text-[#52525B]"
            >
              Message *
            </label>
            <div className="relative">
              <MessageSquare
                size={16}
                className="absolute left-3.5 top-3.5 text-[#52525B]"
                aria-hidden="true"
              />
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or opportunity..."
                className={`w-full rounded-lg border bg-[#FAFAF9] py-2.5 pl-10 pr-3.5 text-sm text-[#111827] transition-colors focus:bg-white focus:outline-none ${
                  errors.message
                    ? "border-red-500 focus:border-red-600"
                    : "border-[#E5E7EB] focus:border-[#1D4ED8]"
                }`}
              />
            </div>
            {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C2410C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send size={16} aria-hidden="true" />
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
