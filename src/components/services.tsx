"use client";

import type { PointerEvent, ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionIntro } from "@/components/section-intro";
import {
  ElectricalScene,
  MaintenanceScene,
  SecurityScene,
  SmartHomeScene,
  SolarScene,
} from "@/components/service-scenes";
import { cn } from "@/lib/utils";

const services: {
  index: string;
  title: string;
  body: string;
  meta: string;
  variant: "wide" | "compact" | "featured";
  className: string;
  scene: ReactNode;
}[] = [
  {
    index: "01",
    title: "Electrical Installation",
    body: "Safe, reliable wiring and installations for homes, offices, and commercial spaces — built to last and built to code.",
    meta: "House wiring · Distribution boards · Lighting",
    variant: "wide",
    className: "lg:col-span-7",
    scene: <ElectricalScene />,
  },
  {
    index: "02",
    title: "Solar & Inverter Systems",
    body: "Clean, dependable solar and inverter setups that cut your energy bills and keep the lights on when the grid can't.",
    meta: "Panels · Inverters · Battery backup",
    variant: "compact",
    className: "lg:col-span-5",
    scene: <SolarScene />,
  },
  {
    index: "03",
    title: "CCTV & Security",
    body: "Surveillance systems that give you eyes on what matters — at home, at work, and everywhere in between.",
    meta: "Cameras · Access control · Remote monitoring",
    variant: "featured",
    className: "lg:col-span-12",
    scene: <SecurityScene />,
  },
  {
    index: "04",
    title: "Smart Home Automation",
    body: "Lighting, access, and climate that respond to you — smart control for a more effortless, efficient space.",
    meta: "Smart lighting · Gates · Climate",
    variant: "compact",
    className: "lg:col-span-5",
    scene: <SmartHomeScene />,
  },
  {
    index: "05",
    title: "Maintenance & Repairs",
    body: "Ongoing servicing and fast repairs that keep every system running safely, efficiently, and without surprises.",
    meta: "Servicing · Fault-finding · Upgrades",
    variant: "wide",
    className: "lg:col-span-7",
    scene: <MaintenanceScene />,
  },
];

const scenePositions: Record<string, string> = {
  wide: "right-0 top-0 h-[52%] w-[72%] sm:bottom-0 sm:top-auto sm:h-[78%] sm:w-[60%]",
  compact: "right-0 top-0 h-[52%] w-[88%] sm:h-[62%] sm:w-full",
  featured:
    "inset-x-0 top-0 h-[50%] w-full sm:left-auto sm:right-0 sm:top-0 sm:h-full sm:w-[60%]",
};

function ServiceCard({
  service,
}: {
  service: (typeof services)[number];
}) {
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    element.style.setProperty("--px", (x - 0.5).toFixed(3));
    element.style.setProperty("--py", (y - 0.5).toFixed(3));
    element.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    element.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  }

  function handlePointerLeave(event: PointerEvent<HTMLElement>) {
    const element = event.currentTarget;

    element.style.setProperty("--px", "0");
    element.style.setProperty("--py", "0");
    element.style.setProperty("--mx", "50%");
    element.style.setProperty("--my", "30%");
  }

  return (
    <article
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "service-card group relative isolate flex h-full min-h-[430px] flex-col overflow-hidden rounded-[28px] border border-white/15 bg-[#0B2546] p-6 text-white sm:p-8 lg:min-h-[470px]",
        service.variant === "featured" && "lg:min-h-[520px]",
      )}
    >
      <div className="card-dots pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 -top-28 h-[360px] w-[360px] rounded-full border border-white/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 -top-16 h-[200px] w-[200px] rounded-full border border-white/[0.06]"
        aria-hidden="true"
      />

      <div
        className={cn(
          "service-scene pointer-events-none absolute",
          scenePositions[service.variant],
        )}
        aria-hidden="true"
      >
        {service.scene}
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,26,51,0)_28%,rgba(7,26,51,0.6)_68%,rgba(7,26,51,0.94)_100%)]"
        aria-hidden="true"
      />

      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
        aria-hidden="true"
      >
        <span className="block h-px w-full origin-left scale-x-0 bg-[#F7941D] transition-transform duration-700 ease-out group-hover:scale-x-100" />
      </span>

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
          {service.index} / 05
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#F7941D]" />
      </div>

      <div
        className={cn(
          "relative z-10 mt-auto",
          service.variant === "featured"
            ? "max-w-[420px]"
            : "max-w-[92%] sm:max-w-[76%]",
        )}
      >
        <h3 className="text-[24px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[30px]">
          {service.title}
        </h3>
        <p className="mt-3 max-w-[42ch] text-[13.5px] font-normal leading-[1.65] text-white/65">
          {service.body}
        </p>
        <p className="mt-5 border-t border-white/15 pt-4 font-sans text-[12.5px] font-normal leading-[1.65] tracking-[0.005em] text-white/50">
          {service.meta}
        </p>
      </div>
    </article>
  );
}

function StackRow({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("lg:sticky lg:top-[9vh]", className)}>
      <div className="grid gap-3 sm:gap-4 lg:grid-cols-12">{children}</div>
    </div>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="light-section relative isolate overflow-hidden border-t border-[#111]/10"
    >
      <Container className="relative z-10 py-20 sm:py-24 lg:py-28">
        <SectionIntro
          label="What we do"
          title="Five disciplines. One dependable team."
          body="Every AEES project draws on the same core skillset — safe, code-compliant electrical work — extended into the systems modern properties actually need."
          aside={
            <Link
              href="/appointment"
              className="group mt-5 inline-flex items-center gap-3 text-[13.5px] font-medium text-[#111]"
            >
              <span className="border-b border-[#111]/25 pb-0.5 transition-colors duration-300 group-hover:border-[#F7941D]">
                Not sure where to start? Book a site survey
              </span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          }
        />

        <div className="mt-10 flex flex-col gap-4 lg:mt-14 lg:gap-0">
          <StackRow className="lg:z-10">
            {services.slice(0, 2).map((service, index) => (
              <Reveal
                key={service.title}
                delay={index * 80}
                className={cn("h-full", service.className)}
              >
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </StackRow>

          <StackRow className="lg:z-20 lg:mt-[14vh]">
            <Reveal className="h-full lg:col-span-12">
              <ServiceCard service={services[2]} />
            </Reveal>
          </StackRow>

          <StackRow className="lg:z-30 lg:mt-[14vh]">
            {services.slice(3).map((service, index) => (
              <Reveal
                key={service.title}
                delay={index * 80}
                className={cn("h-full", service.className)}
              >
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </StackRow>
        </div>
      </Container>
    </section>
  );
}
