"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const fieldClass =
  "h-12 w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 text-[15px] font-normal text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#F7941D]/70 focus:bg-white/[0.07]";

const labelClass =
  "mb-2 block text-[12.5px] font-medium tracking-[0.01em] text-white/60";

export function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div
        role="status"
        className="flex min-h-[420px] flex-col items-center justify-center rounded-[28px] border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-sm sm:p-10"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F7941D] text-[#071012]">
          <Check size={26} strokeWidth={2} aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-[26px] font-medium tracking-[-0.03em] text-white">
          Request received.
        </h2>
        <p className="mt-3 max-w-[360px] text-[14px] font-normal leading-[1.6] text-white/60">
          We review every request personally and respond within one business
          day to confirm a time that works for you.
        </p>
        <Link
          href="/"
          className="hero-btn hero-btn-ghost mt-7"
        >
          Back to home
          <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <form
      className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className={labelClass}>
            Company name
            <span className="ml-1.5 font-normal text-white/35">
              (or “Individual” if personal)
            </span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company or organisation"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="name" className={labelClass}>
            Your full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Full name"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+234 000 000 0000"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            What would you like to talk about?
          </label>
          <textarea
            id="message"
            name="message"
            required
            placeholder="Tell us a little about what you need — a sentence is fine."
            className={`${fieldClass} min-h-[128px] resize-y py-3`}
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] font-normal leading-[1.5] text-white/35">
          We respond within one business day.
        </p>
        <button type="submit" className="hero-btn hero-btn-solid justify-center">
          Book Appointment
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
