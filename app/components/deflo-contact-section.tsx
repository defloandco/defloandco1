"use client";

/**
 * Contact form and site footer.
 *
 * Form submits to Formspree (configured via NEXT_PUBLIC_FORMSPREE_ID env var).
 * Includes client-side validation and social links in the footer.
 */

import { type FormEvent, useState } from "react";

const footerLinks = [
  { label: "Pinterest", href: "https://www.pinterest.com/defloandco/" },
  { label: "Instagram", href: "https://www.instagram.com/defloandco/" },
  { label: "Facebook", href: "https://www.facebook.com/people/Deflo-Co/61573634521549/" },
  { label: "Houzz", href: "https://www.houzz.com/professionals/interior-designers-and-decorators/defloandco-pfvwus-pf~1674774274/__public" },
];

export function DefloContactSection() {
  const [formValues, setFormValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    referralSource: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  function updateValue(name: string, value: string) {
    setFormValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name] && !current.form) return current;
      const next = { ...current };
      delete next[name];
      delete next.form;
      return next;
    });
    setStatusMessage("");
  }

  function validate() {
    const nextErrors: Record<string, string> = {};
    if (!formValues.firstName.trim()) nextErrors.firstName = "First name is required.";
    if (!formValues.lastName.trim()) nextErrors.lastName = "Last name is required.";
    if (!formValues.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!formValues.message.trim()) nextErrors.message = "Message is required.";
    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatusMessage("Please correct the highlighted fields.");
      setIsSuccess(false);
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setStatusMessage("");

    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
    if (!formspreeId) {
      setStatusMessage("Contact form is not configured yet.");
      setIsSuccess(false);
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          firstName: formValues.firstName.trim(),
          lastName: formValues.lastName.trim(),
          email: formValues.email.trim(),
          referralSource: formValues.referralSource.trim(),
          message: formValues.message.trim(),
        }),
      });

      if (!res.ok) throw new Error("Submission failed");

      setFormValues({ firstName: "", lastName: "", email: "", referralSource: "", message: "" });
      setStatusMessage("Thank you \u2014 we'll be in touch soon.");
      setIsSuccess(true);
    } catch {
      setStatusMessage("Something went wrong. Please try again or email us directly.");
      setIsSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="bg-[var(--deflo-primary)]">
        <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-32">
          {/* Section header */}
          <div className="mb-16 max-w-xl">
            <p className="font-nav mb-4 text-[11px] uppercase tracking-[0.2em] text-white/70">
              Get in Touch
            </p>
            <h2 className="font-display text-5xl font-thin leading-[1.05] text-white md:text-6xl">
              Let&rsquo;s Create Together
            </h2>
          </div>

          <div className="grid gap-16 lg:grid-cols-[1fr_1fr]">
            {/* Form */}
            <form className="space-y-8" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-6 md:grid-cols-2">
                <InputField
                  label="First Name"
                  name="firstName"
                  value={formValues.firstName}
                  error={errors.firstName}
                  onChange={(v) => updateValue("firstName", v)}
                />
                <InputField
                  label="Last Name"
                  name="lastName"
                  value={formValues.lastName}
                  error={errors.lastName}
                  onChange={(v) => updateValue("lastName", v)}
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  value={formValues.email}
                  error={errors.email}
                  onChange={(v) => updateValue("email", v)}
                />
                <InputField
                  label="How Did You Hear About Us?"
                  name="referralSource"
                  value={formValues.referralSource}
                  error={errors.referralSource}
                  onChange={(v) => updateValue("referralSource", v)}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="font-nav text-[11px] uppercase tracking-[0.15em] text-white/70">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formValues.message}
                  onChange={(e) => updateValue("message", e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  className="min-h-32 resize-y border-b border-white/30 bg-transparent py-3 text-sm text-white outline-none transition-colors focus:border-white/70"
                />
                {errors.message && (
                  <span className="font-nav text-[10px] uppercase tracking-[0.15em] text-red-300">
                    {errors.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="font-nav inline-block border border-white bg-transparent px-10 py-3.5 text-[11px] uppercase tracking-[0.2em] text-white transition-all duration-200 hover:bg-white hover:text-[var(--deflo-primary)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
              {statusMessage && (
                <p
                  className={`font-nav text-[11px] uppercase tracking-[0.15em] ${
                    isSuccess ? "text-green-300" : "text-red-300"
                  }`}
                >
                  {statusMessage}
                </p>
              )}
            </form>

            {/* Right side - philosophy text */}
            <div className="flex flex-col justify-center">
              <blockquote className="border-l-2 border-white/30 pl-8">
                <p className="font-display text-2xl font-thin leading-relaxed text-white md:text-3xl">
                  We believe every space tells a story. Let us help you write yours.
                </p>
              </blockquote>
              <p className="mt-8 font-nav text-sm font-light leading-relaxed text-white/80">
                Whether you&rsquo;re reimagining a single room or transforming an entire home,
                we&rsquo;d love to hear about your vision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[var(--deflo-primary-dark)]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row md:px-10">
          <p className="font-nav text-[10px] uppercase tracking-[0.15em] text-white/60">
            &copy; {new Date().getFullYear()} DeFlo &amp; Co. All rights reserved.
          </p>
          <div className="flex gap-8">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-nav text-[10px] uppercase tracking-[0.15em] text-white/60 transition-colors hover:text-white/80"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}

function InputField({
  label,
  name,
  type = "text",
  value,
  error,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const id = `contact-${name}`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-nav text-[11px] uppercase tracking-[0.15em] text-white/70">
        {label}
      </label>
      <input
        id={id}
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        className="border-b border-white/30 bg-transparent py-3 text-sm text-white outline-none transition-colors focus:border-white/70"
      />
      {error && (
        <span className="font-nav text-[10px] uppercase tracking-[0.15em] text-red-300">
          {error}
        </span>
      )}
    </div>
  );
}
