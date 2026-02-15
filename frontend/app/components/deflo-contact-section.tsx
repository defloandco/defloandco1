"use client";

import { type FormEvent, useState } from "react";

/** Upper social/footer links rendered in the contact section. */
const socialTop = ["Pinterest", "Facebook", "Instagram", "Houzz"];
/** Secondary social/footer links rendered in the contact section. */
const socialBottom = ["Careers", "Press", "Newsletter", "Chronicles"];

/**
 * Shared contact section used across all Deflo views.
 */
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
      if (!current[name] && !current.form) {
        return current;
      }
      const next = { ...current };
      delete next[name];
      delete next.form;
      return next;
    });
    setStatusMessage("");
  }

  function validate() {
    const nextErrors: Record<string, string> = {};

    if (!formValues.firstName.trim()) {
      nextErrors.firstName = "First name is required.";
    }
    if (!formValues.lastName.trim()) {
      nextErrors.lastName = "Last name is required.";
    }
    if (!formValues.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!formValues.message.trim()) {
      nextErrors.message = "Message is required.";
    }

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

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formValues.firstName.trim(),
          lastName: formValues.lastName.trim(),
          email: formValues.email.trim(),
          referralSource: formValues.referralSource.trim(),
          message: formValues.message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { errors?: Record<string, string> }
        | null;

      if (!response.ok) {
        setErrors(payload?.errors ?? {});
        setStatusMessage(payload?.errors?.form ?? "Unable to submit right now. Please try again.");
        setIsSuccess(false);
        return;
      }

      setFormValues({
        firstName: "",
        lastName: "",
        email: "",
        referralSource: "",
        message: "",
      });
      setStatusMessage("Thanks, your message has been sent.");
      setIsSuccess(true);
    } catch {
      setStatusMessage("Unable to submit right now. Please try again.");
      setIsSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[1350px] bg-[#844b40] px-5 pb-20 pt-16 text-white md:px-8 lg:px-12"
    >
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <form className="space-y-6 p-0 md:p-0" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
                First Name
              </span>
              <input
                type="text"
                name="firstName"
                value={formValues.firstName}
                onChange={(event) => updateValue("firstName", event.target.value)}
                aria-invalid={Boolean(errors.firstName)}
                className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
              />
              {errors.firstName ? (
                <span className="font-nav text-[0.6rem] uppercase tracking-[0.2em] text-[#ffd9d1]">{errors.firstName}</span>
              ) : null}
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
                Last Name
              </span>
              <input
                type="text"
                name="lastName"
                value={formValues.lastName}
                onChange={(event) => updateValue("lastName", event.target.value)}
                aria-invalid={Boolean(errors.lastName)}
                className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
              />
              {errors.lastName ? (
                <span className="font-nav text-[0.6rem] uppercase tracking-[0.2em] text-[#ffd9d1]">{errors.lastName}</span>
              ) : null}
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
                Email Address
              </span>
              <input
                type="email"
                name="email"
                value={formValues.email}
                onChange={(event) => updateValue("email", event.target.value)}
                aria-invalid={Boolean(errors.email)}
                className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
              />
              {errors.email ? (
                <span className="font-nav text-[0.6rem] uppercase tracking-[0.2em] text-[#ffd9d1]">{errors.email}</span>
              ) : null}
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
                How Did You Hear About Us?
              </span>
              <input
                type="text"
                name="referralSource"
                value={formValues.referralSource}
                onChange={(event) => updateValue("referralSource", event.target.value)}
                aria-invalid={Boolean(errors.referralSource)}
                className="h-11 border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
              />
              {errors.referralSource ? (
                <span className="font-nav text-[0.6rem] uppercase tracking-[0.2em] text-[#ffd9d1]">{errors.referralSource}</span>
              ) : null}
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-white/70">
              Message
            </span>
            <textarea
              name="message"
              value={formValues.message}
              onChange={(event) => updateValue("message", event.target.value)}
              aria-invalid={Boolean(errors.message)}
              className="min-h-24 resize-y border-b border-white/70 bg-transparent text-sm text-white outline-none focus:border-white/90"
            />
            {errors.message ? (
              <span className="font-nav text-[0.6rem] uppercase tracking-[0.2em] text-[#ffd9d1]">{errors.message}</span>
            ) : null}
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="font-nav inline-flex h-11 w-full items-center justify-center bg-white px-7 text-[0.68rem] uppercase tracking-[0.26em] text-[#82594b] transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
          {statusMessage ? (
            <p className={`font-nav text-[0.62rem] uppercase tracking-[0.2em] ${isSuccess ? "text-[#e4f4e8]" : "text-[#ffd9d1]"}`}>
              {statusMessage}
            </p>
          ) : null}
        </form>

        <div className="flex flex-col justify-between gap-8">
          <h2 className="font-display whitespace-pre-line text-6xl uppercase leading-[1.05] tracking-[0.14em] text-black md:text-7xl lg:text-8xl">
            {"Lets\nCreate\nTogether"}
          </h2>
          <div className="space-y-3 border-t border-white/20 pt-10">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {socialTop.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-black hover:opacity-70"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {socialBottom.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="font-nav text-[0.66rem] uppercase tracking-[0.24em] text-black hover:opacity-70"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
