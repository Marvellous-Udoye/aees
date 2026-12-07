import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Clock, Mail, Phone } from "lucide-react";

import { AppointmentForm } from "@/components/appointment-form";
import { Container } from "@/components/container";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Tell us a bit about your company and what you need — AEES will follow up to confirm a time that works for a site visit or a call.",
};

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
  {
    icon: Phone,
    label: "Call",
    value: "+234 706 269 2654",
    href: "tel:+2347062692654",
  },
  {
    icon: Mail,
    label: "Email",
    value: "aees.services@gmail.com",
    href: "mailto:aees.services@gmail.com",
  },
  {
    icon: Clock,
    label: "Response time",
    value: "Within 1 business day",
  },
];

export default function AppointmentPage() {
  return (
    <>
      <SiteHeader />

      <main className="section-shell relative isolate overflow-hidden">
        <div className="section-grid pointer-events-none absolute inset-0 -z-10" />

        <Container className="relative z-10 pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-40">
          <div
            className="fade max-w-[820px]"
            style={{ "--fd": "0.2s" } as CSSProperties}
          >
            <p className="section-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F7941D]" />
              Let&apos;s talk
            </p>
            <h1 className="mt-5 text-[34px] font-medium leading-[1.08] tracking-[-0.038em] text-white sm:text-[42px]">
              Book an appointment
            </h1>
            <p className="mt-5 max-w-[640px] text-[15px] font-normal leading-[1.65] text-white/60">
              Tell us a bit about your company and what you need — we&apos;ll
              follow up to confirm a time that works for a site visit or a call.
            </p>
          </div>

          <div className="mt-12 grid items-start gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <AppointmentForm />

            <aside className="flex flex-col gap-4">
              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
                <h2 className="text-[17px] font-medium tracking-[-0.02em] text-white">
                  What happens next
                </h2>
                <ol className="mt-6 flex flex-col gap-5">
                  {steps.map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F7941D]/35 bg-[#F7941D]/10 font-mono text-[11px] text-[#F7941D]">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-[14px] font-medium leading-[1.4] text-white">
                          {step.title}
                        </p>
                        <p className="mt-1 text-[13px] font-normal leading-[1.55] text-white/50">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
                <h2 className="text-[17px] font-medium tracking-[-0.02em] text-white">
                  Prefer to talk first?
                </h2>

                <div className="mt-5 flex flex-col gap-4">
                  {contact.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div key={item.label} className="flex items-start gap-3.5">
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#F7941D]">
                          <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-[11.5px] font-normal uppercase tracking-[0.14em] text-white/35">
                            {item.label}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="mt-1 block text-[14px] font-normal text-white/80 transition-colors hover:text-[#F7941D]"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="mt-1 text-[14px] font-normal text-white/80">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </main>

      <SiteFooter />
    </>
  );
}
