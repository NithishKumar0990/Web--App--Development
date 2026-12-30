import { useState, type FormEvent } from "react";
import { Mail, Phone, User, MessageSquare, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { getApiUrl } from "../utils/api";
import { PROFILE } from "../data/portfolio";

type ContactFormProps = {
  headingAs?: "h1" | "h2" | "h3";
};

export default function ContactForm({ headingAs = "h2" }: ContactFormProps) {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    website: "", // honeypot field
  });

  const Heading = headingAs;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!form.name || form.name.trim().length < 2) {
      newErrors.name = "Please enter a valid name (minimum 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email || !emailRegex.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (form.phone && !/^[+]?[\d\s\-()]{10,15}$/.test(form.phone)) {
      newErrors.phone = "Please enter a valid phone number (10–15 digits).";
    }

    if (!form.message || form.message.trim().length < 10) {
      newErrors.message = "Please enter a message (minimum 10 characters).";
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
      const isJson = Boolean(contentType && contentType.includes("application/json"));

      if (!isJson) {
        const text = await response.text();
        console.error("Unexpected non-JSON response:", text.substring(0, 500));
        setError("Unable to send message right now. Please try again later or email me directly.");
        return;
      }

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
        errors?: Record<string, string | string[]>;
      };

      if (response.ok && data.success) {
        setSuccess(true);
        setForm({ name: "", phone: "", email: "", message: "", website: "" });
      } else if (data.errors) {
        const backendErrors: Record<string, string> = {};
        Object.entries(data.errors).forEach(([key, value]) => {
          backendErrors[key] = Array.isArray(value) ? value[0] : String(value);
        });
        setErrors(backendErrors);
      } else {
        setError(data.error || data.message || "Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error("Network Error:", err);
      setError("Network error. Unable to reach the server. Please email me directly instead.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="mx-auto w-full max-w-xl rounded-2xl border border-rule bg-surface p-8 text-center sm:p-10">
        <CheckCircle2 size={44} aria-hidden="true" className="mx-auto text-success" />
        <Heading className="mt-4 text-2xl font-bold text-ink">Message sent</Heading>
        <p className="mt-2 text-base text-ink-muted" role="status" aria-live="polite">
          Thanks for reaching out. I will review your message and reply shortly.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setSuccess(false)}
            className="rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink/90"
          >
            Send another message
          </button>
          <a
            href={`mailto:${PROFILE.email}`}
            className="rounded-lg border border-rule bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle"
          >
            Email directly
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border border-rule bg-surface p-6 sm:p-8">
      <Heading className="text-2xl font-bold text-ink sm:text-3xl">Get in touch</Heading>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        Send a message using the form below, or email{" "}
        <a href={`mailto:${PROFILE.email}`} className="font-medium text-accent hover:underline">
          {PROFILE.email}
        </a>
        .
      </p>

      {error && (
        <div
          role="alert"
          aria-live="assertive"
          className="mt-5 flex items-start gap-2.5 rounded-lg border border-danger/30 bg-red-50 p-3.5 text-sm text-danger"
        >
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {/* Hidden honeypot field */}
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

        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-ink">
            Full name <span className="text-danger">*</span>
          </label>
          <div className="relative">
            <User
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 text-ink-subtle"
            />
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className={`w-full rounded-lg border bg-surface py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 ${
                errors.name
                  ? "border-danger focus:ring-danger/30"
                  : "border-rule focus:border-accent focus:ring-accent/20"
              }`}
            />
          </div>
          {errors.name && (
            <p id="contact-name-error" role="alert" className="mt-1 text-xs text-danger">
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-ink">
              Email address <span className="text-danger">*</span>
            </label>
            <div className="relative">
              <Mail
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 text-ink-subtle"
              />
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className={`w-full rounded-lg border bg-surface py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 ${
                  errors.email
                    ? "border-danger focus:ring-danger/30"
                    : "border-rule focus:border-accent focus:ring-accent/20"
                }`}
              />
            </div>
            {errors.email && (
              <p id="contact-email-error" role="alert" className="mt-1 text-xs text-danger">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-ink">
              Phone (optional)
            </label>
            <div className="relative">
              <Phone
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 text-ink-subtle"
              />
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className={`w-full rounded-lg border bg-surface py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 ${
                  errors.phone
                    ? "border-danger focus:ring-danger/30"
                    : "border-rule focus:border-accent focus:ring-accent/20"
                }`}
              />
            </div>
            {errors.phone && (
              <p id="contact-phone-error" role="alert" className="mt-1 text-xs text-danger">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-ink">
            Message <span className="text-danger">*</span>
          </label>
          <div className="relative">
            <MessageSquare
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 text-ink-subtle"
            />
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              aria-required="true"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about the role, project, or question..."
              className={`w-full resize-y rounded-lg border bg-surface py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 ${
                errors.message
                  ? "border-danger focus:ring-danger/30"
                  : "border-rule focus:border-accent focus:ring-accent/20"
              }`}
            />
          </div>
          {errors.message ? (
            <p id="contact-message-error" role="alert" className="mt-1 text-xs text-danger">
              {errors.message}
            </p>
          ) : (
            <p id="contact-message-hint" className="mt-1 text-xs text-ink-muted">
              Minimum 10 characters. Your details are used only to reply to your inquiry.
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Sending...
            </>
          ) : (
            <>
              <Send size={15} aria-hidden="true" />
              Send message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
