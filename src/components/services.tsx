import Link from "next/link";
import {
  ArrowUpRight,
  House,
  ShieldCheck,
  Sun,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";

const services: {
  icon: LucideIcon;
  title: string;
  body: string;
}[] = [
  {
    icon: Zap,
    title: "Electrical Installation",
    body: "Safe, reliable wiring and installations for homes, offices, and commercial spaces — built to last and built to code.",
  },
  {
    icon: Sun,
    title: "Solar & Inverter Systems",
    body: "Clean, dependable solar and inverter setups that cut your energy bills and keep the lights on when the grid can't.",
  },
  {
    icon: ShieldCheck,
    title: "CCTV & Security",
    body: "Surveillance systems that give you eyes on what matters — at home, at work, and everywhere in between.",
  },
  {
    icon: House,
    title: "Smart Home Automation",
    body: "Lighting, access, and climate that respond to you — smart control for a more effortless, efficient space.",
  },
  {
    icon: Wrench,
    title: "Maintenance & Repairs",
    body: "Ongoing servicing and fast repairs that keep every system running safely, efficiently, and without surprises.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="section-shell relative isolate overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div className="section-grid pointer-events-none absolute inset-0 -z-10" />

      <Container>
        <Reveal className="max-w-[820px]">
          <p className="section-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F7941D]" />
            What we do
          </p>
          <h2 className="mt-5 text-[34px] font-medium leading-[1.1] tracking-[-0.035em] text-white sm:text-[42px]">
            Five disciplines. One reliable team.
          </h2>
          <p className="mt-5 max-w-[700px] text-[15px] font-normal leading-[1.65] text-white/60">
            Every AEES project draws on the same core skillset — safe,
            code-compliant electrical work — extended into the systems modern
            properties actually need.
          </p>
        </Reveal>

        <div className="mt-12 grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal
                key={service.title}
                delay={index * 70}
                className="h-full"
              >
                <article className="group flex h-full min-h-[230px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[#F7941D]/45 hover:bg-white/[0.07]">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#F7941D] transition-colors duration-300 group-hover:border-[#F7941D]/40 group-hover:bg-[#F7941D]/10">
                      <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.16em] text-white/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-[18px] font-medium tracking-[-0.02em] text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] font-normal leading-[1.6] text-white/55">
                      {service.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={350} className="h-full">
            <article className="flex h-full min-h-[230px] flex-col justify-between rounded-2xl bg-[#F7941D] p-6 text-[#071012]">
              <div className="flex items-start justify-between">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#071012]/60">
                  NOT SURE?
                </p>
                <ArrowUpRight
                  size={20}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="opacity-70"
                />
              </div>

              <div className="mt-8">
                <h3 className="text-[18px] font-medium tracking-[-0.02em]">
                  Not sure what you need?
                </h3>
                <p className="mt-2.5 text-[13.5px] font-normal leading-[1.6] text-[#071012]/70">
                  Tell us about your space and your goals — we&apos;ll recommend
                  the right combination of services for you.
                </p>
                <Link
                  href="/appointment"
                  className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold underline decoration-[#071012]/25 underline-offset-[5px] transition-colors hover:decoration-[#071012]"
                >
                  Talk to our team
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
