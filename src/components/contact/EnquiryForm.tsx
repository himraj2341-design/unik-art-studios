"use client";

import { motion } from "framer-motion";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { site, whatsappUrl } from "@/lib/site";

const eventTypes = ["Wedding", "Engagement", "Haldi & Mehndi", "Pre-wedding", "Baby shower", "Maternity", "Special event", "Other"];
const interests = ["Photography", "Films", "Reels", "Album"];

type Values = Record<"name" | "email" | "phone" | "type" | "date" | "location" | "message", string>;
type Errors = Partial<Record<keyof Values, string>>;

function validate({ name, email, phone, date, location }: Values): Errors {
  const errors: Errors = {};
  if (!name) errors.name = "Enter your name.";
  const digits = phone.replace(/\D/g, "").length;
  if (!phone) errors.phone = "Enter your phone number.";
  else if (!/^\+?[\d\s()-]+$/.test(phone) || digits < 10 || digits > 15) errors.phone = "Enter a phone number with 10 to 15 digits.";
  if (!email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Check the email address, for example name@example.com.";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (!date) errors.date = "Choose your event date. An estimate is fine.";
  else if (new Date(`${date}T00:00`) < today) errors.date = "Choose a date that has not passed.";
  if (!location) errors.location = "Enter the city or venue.";
  return errors;
}

function whatsappLink(values: Values, interested: string[]) {
  const message = [
    `Hello ${site.name}, I'd like to check availability.`,
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Event: ${values.type}`,
    `Date: ${values.date.split("-").reverse().join("-")}`,
    `Location: ${values.location}`,
    interested.length > 0 && `Interested in: ${interested.join(", ")}`,
    values.message && `Message: ${values.message}`,
  ];
  return whatsappUrl(message.filter(Boolean).join("\n"));
}

/**
 * Checks the answers in the browser. There is no server behind it: once site.whatsapp is set
 * the enquiry opens as a WhatsApp message, and until then the form says that nothing was sent.
 */
export function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<{ ok: boolean; text: string; link?: string } | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (name: keyof Values) => String(data.get(name) ?? "").trim();
    const values: Values = {
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      type: get("type"),
      date: get("date"),
      location: get("location"),
      message: get("message"),
    };
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setResult(null);
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const link = whatsappLink(values, data.getAll("interest").map(String));
    if (!link) {
      setResult({
        ok: false,
        text: "Your details are complete, but online enquiries are not open yet, so nothing has been sent.",
      });
      return;
    }
    window.open(link, "_blank", "noopener");
    setResult({ ok: true, text: "Your enquiry is ready in WhatsApp. Press send there to reach us.", link });
  }

  const props = (name: keyof Values) => ({
    name,
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: () => errors[name] && setErrors({ ...errors, [name]: undefined }),
    className: "field aria-invalid:border-error",
  });

  return (
    <form
      ref={form}
      noValidate
      onSubmit={onSubmit}
      className="grid items-start gap-6 rounded-3xl border border-line-strong bg-night p-5 sm:grid-cols-2 sm:p-10 lg:p-14"
    >
      <Field name="name" label="Full name" error={errors.name}>
        <input {...props("name")} required autoComplete="name" placeholder="Your name" />
      </Field>
      <Field name="phone" label="Phone" error={errors.phone}>
        <input {...props("phone")} type="tel" required autoComplete="tel" placeholder="+91" />
      </Field>
      <Field name="email" label="Email" error={errors.email} wide>
        <input {...props("email")} type="email" required autoComplete="email" placeholder="name@example.com" />
      </Field>
      <Field name="type" label="Event type">
        <select {...props("type")}>
          {eventTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </Field>
      <Field name="date" label="Event date" error={errors.date}>
        <input {...props("date")} type="date" required />
      </Field>
      <Field name="location" label="City / venue" error={errors.location} wide>
        <input {...props("location")} required placeholder="Where is it happening?" />
      </Field>
      <fieldset className="sm:col-span-2">
        <legend className="field-label">I&apos;m interested in</legend>
        <div className="mt-2 flex flex-wrap gap-x-7">
          {interests.map((interest, i) => (
            <label key={interest} className="flex min-h-11 items-center gap-3 text-[0.9375rem]">
              <input type="checkbox" name="interest" value={interest} defaultChecked={i === 0} className="size-[18px] accent-white scheme-dark" />
              {interest}
            </label>
          ))}
        </div>
      </fieldset>
      <Field name="message" label="Tell us about it (optional)" wide>
        <textarea
          {...props("message")}
          maxLength={1000}
          placeholder="Number of days, functions, anything special…"
          className="field h-30 py-3"
        />
      </Field>
      <button type="submit" className={`${buttonClass("solid")} min-h-14 sm:col-span-2`}>
        Send enquiry
      </button>
      <div role="status" className="empty:hidden sm:col-span-2">
        {result && (
          <motion.p
            key={result.text}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`border-l-2 py-1 pl-4 text-sm leading-relaxed ${result.ok ? "border-white" : "border-error"}`}
          >
            {result.text}
            {result.link && (
              <>
                {" "}
                <a href={result.link} target="_blank" rel="noopener noreferrer" className="text-silver underline">
                  Open WhatsApp again
                </a>
              </>
            )}
          </motion.p>
        )}
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  error,
  wide = false,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="field-label">
        {label}
      </label>
      {children}
      {error && (
        <motion.p
          id={`${name}-error`}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-2 text-sm text-error"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
