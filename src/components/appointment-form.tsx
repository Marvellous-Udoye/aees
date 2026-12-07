"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Container } from "@/components/container";
import { StarMark } from "@/components/section-intro";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "You send the details",
    body: "Share your company, contact details, and what you need.",
  },
  {
    title: "We call or email to confirm",
    body: "We review every request personally and respond within one business day.",
  },
  {
    title: "We schedule your visit",
    body: "We agree a time for a site visit or a call that works for you.",
  },
];

const contact = [
  { label: "Call", value: "+234 706 269 2654", href: "tel:+2347062692654" },
  {
    label: "Email",
    value: "aees.services@gmail.com",
    href: "mailto:aees.services@gmail.com",
  },
  { label: "Response time", value: "Within 1 business day" },
];

const stats = [
  { value: "1 day", label: "Response to every request" },
  { value: "04", label: "Disciplines, one team" },
  { value: "20", label: "Capabilities under one roof" },
];

const fieldWrap = "group";
const labelClass =
  "mb-2.5 block text-[14px] font-semibold tracking-[0.005em] text-[#111] transition-colors duration-300 group-focus-within:text-[#B96A08]";
const fieldClass =
  "w-full border-b border-[#111]/35 bg-transparent pb-3 text-[18px] font-medium text-[#111] caret-[#F7941D] outline-none transition-colors duration-300 placeholder:font-normal placeholder:text-[#111]/55 focus:border-[#111]";

function Sprout() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#F7941D"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-9 w-9"
      aria-hidden="true"
    >
      <path d="M4 21h16" />
      <path d="M12 21v-9" />
      <path d="M12 12C12 8.5 9.5 6 5.5 6c0 3.5 2.5 6 6.5 6Z" />
      <path d="M12 10c0-3.5 2.5-6 6.5-6 0 3.5-2.5 6-6.5 6Z" />
    </svg>
  );
}

export function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <Container className="relative z-10 py-24 sm:py-28 lg:py-32">
        <div role="status" className="flex flex-col items-center text-center">
          <span
            className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-[22px] bg-[linear-gradient(135deg,#F7941D_0%,#DE5A0E_100%)]"
            aria-hidden="true"
          >
            <span className="absolute left-[10%] top-[6%] h-[34%] w-[55%] -rotate-12 rounded-full bg-white/30 blur-[3px]" />
            <Check size={30} strokeWidth={2.2} className="relative text-white" />
          </span>
          <h2 className="mt-8 max-w-[16ch] text-[clamp(40px,7vw,72px)] font-medium leading-[1.02] tracking-[-0.04em] text-[#111]">
            Request received.
          </h2>
          <p className="mt-5 max-w-[46ch] text-[15px] font-normal leading-[1.65] text-[#111]/60">
            We review every request personally and respond within one business
            day to confirm a time that works for you.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#111] px-6 text-[13.5px] font-medium text-[#EBEFE5] transition-[background-color,transform] duration-300 hover:bg-[#0B2546] active:scale-[0.99]"
            >
              Back to home
              <ArrowRight
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="inline-flex h-12 items-center rounded-full border border-[#111]/25 px-6 text-[13.5px] font-medium text-[#111] transition-colors duration-300 hover:border-[#111]/60"
            >
              Send another request
            </button>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <>
      <Container className="relative z-10 pb-4 pt-16 sm:pt-20 lg:pt-24">

        {/* Ledger form — no card, just rules */}
        <form
          className=""
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="grid gap-x-10 gap-y-8 pt-10 sm:grid-cols-2">
            <div className={fieldWrap}>
              <label htmlFor="company" className={labelClass}>
                Company name
                <span className="ml-1.5 text-[12.5px] font-medium text-[#111]/55">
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

            <div className={fieldWrap}>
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

            <div className={fieldWrap}>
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

            <div className={fieldWrap}>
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

            <div className={`${fieldWrap} sm:col-span-2`}>
              <label htmlFor="message" className={labelClass}>
                What would you like to talk about?
              </label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Tell us a little about what you need — a sentence is fine."
                className={`${fieldClass} min-h-[104px] resize-y`}
              />
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[14px] font-medium leading-[1.5] text-[#111]/70">
              We respond within one business day.
            </p>
            <button
              type="submit"
              className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#111] px-7 text-[14px] font-medium text-[#EBEFE5] transition-[background-color,transform] duration-300 hover:bg-[#0B2546] active:scale-[0.99]"
            >
              Book Appointment
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        </form>

        {/* What happens next — hairline columns, no cards */}
        <div className="mt-16 border-t border-[#111]/15 pt-10 lg:mt-20">
          <div className="flex items-center justify-between">
            <h3 className="text-[24px] font-semibold tracking-[-0.025em] text-[#111] sm:text-[28px]">
              What happens next
            </h3>
            <StarMark className="h-4 w-4 text-[#F7941D]" />
          </div>
          <div className="mt-7 grid gap-8 sm:grid-cols-3 sm:gap-0">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={cn(
                  index > 0 && "sm:border-l sm:border-[#111]/15 sm:pl-8",
                )}
              >
                <p className="text-[15px] font-semibold tracking-[0.08em] text-[#B96A08]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 text-[18px] font-semibold leading-[1.35] text-[#111]">
                  {step.title}
                </p>
                <p className="mt-2 max-w-[36ch] text-[14.5px] font-normal leading-[1.65] text-[#111]/70">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* Notched strip — stats + contact */}
      <div className="relative z-10 mt-20 lg:mt-24">
        {/* <svg
          viewBox="0 0 1440 62"
          preserveAspectRatio="none"
          className="block h-[44px] w-full sm:h-[54px]"
          aria-hidden="true"
        >
          <path
            d="M0 62 H1062 C1092 62 1098 54 1116 34 C1138 9 1146 1 1178 1 H1440 V62 Z"
            fill="#0B2546"
          />
        </svg> */}

        <div className="bg-[#0B2546] text-white">
          <Container className="pb-14 pt-10 lg:pb-16">
            <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="max-w-[16ch] text-[26px] font-medium leading-[1.15] tracking-[-0.025em]">
                  Nothing great is built alone.
                </p>
                <div className="mt-7">
                  <Sprout />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 lg:col-span-5">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[34px] font-medium leading-none tracking-[-0.04em] sm:text-[42px] lg:text-[48px]">
                      {stat.value}
                    </p>
                    <p className="mt-2.5 text-[12.5px] font-normal leading-[1.5] text-white/55">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-3">
                {contact.map((item, index) => (
                  <div
                    key={item.label}
                    className={cn(
                      "py-3.5",
                      index > 0 && "border-t border-white/15",
                      index === 0 && "pt-0",
                    )}
                  >
                    <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/45">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 block text-[14.5px] font-medium text-white transition-colors hover:text-[#F7941D]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-[14.5px] font-medium text-white">
                        {item.value}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </div>
    </>
  );
}
