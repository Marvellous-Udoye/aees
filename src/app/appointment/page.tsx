import type { Metadata } from "next";
import Image from "next/image";
import { Zap } from "lucide-react";

import { AppointmentForm } from "@/components/appointment-form";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { StarMark } from "@/components/section-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Tell us a bit about your company and what you need — AEES will follow up to confirm a time that works for a site visit or a call.",
};

export default function AppointmentPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Dark editorial header — echoes the hero and service cards */}
        <section className="relative isolate overflow-hidden bg-[#050d0f]">
          <div className="hero-media absolute inset-0 -z-20 overflow-hidden bg-[#0a1417]">
            <Image
              src="/images/aees/hero.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              unoptimized
              aria-hidden="true"
              className="object-cover object-center"
            />
          </div>
          <div className="hero-shade pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
          <div className="hero-grain pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,19,25,0.72)_0%,rgba(5,13,15,0.55)_45%,rgba(5,13,15,0.94)_100%)]"
            aria-hidden="true"
          />
          <div
            className="section-grid pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          <div
            className="card-dots pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -top-28 h-[360px] w-[360px] rounded-full border border-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-10 -top-16 h-[200px] w-[200px] rounded-full border border-white/[0.06]"
            aria-hidden="true"
          />

          <Container className="relative z-10 pb-16 pt-32 sm:pt-36 lg:pb-20 lg:pt-44">
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <Reveal>
                  <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.05] py-1.5 pl-1.5 pr-4 backdrop-blur-md">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F7941D] text-[#071012]">
                      <Zap size={11} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className="text-[10.5px] font-medium uppercase leading-none tracking-[0.2em] text-white/75">
                      Let&apos;s talk
                    </span>
                  </span>
                </Reveal>

                <Reveal delay={80}>
                  <h1 className="reveal-clip mt-6 max-w-[14ch] text-[42px] font-medium leading-[1.02] tracking-[-0.045em] text-white sm:text-[56px] lg:text-[66px]">
                    Book an appointment.
                  </h1>
                </Reveal>
              </div>

              <div className="lg:col-span-4">
                <Reveal delay={160}>
                  <p className="max-w-[38ch] text-[15px] font-normal leading-[1.65] text-white/70">
                    Tell us a bit about your company and what you need —
                    we&apos;ll follow up to confirm a time that works for a
                    site visit or a call.
                  </p>
                  <p className="mt-6 flex items-center gap-3 text-[13px] font-medium text-white/80">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-[#F7941D]/60 motion-safe:animate-ping" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F7941D]" />
                    </span>
                    We respond within one business day
                    <StarMark className="h-4 w-4 text-[#F7941D]" />
                  </p>
                </Reveal>
              </div>
            </div>
          </Container>
        </section>

        {/* Light section — ledger form, steps, notched strip */}
        <section className="light-section relative isolate overflow-hidden">
          <AppointmentForm />
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
