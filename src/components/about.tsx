import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/container";
import { ParallaxPortrait } from "@/components/parallax-portrait";
import { Reveal } from "@/components/reveal";
import { SectionIntro, StarMark } from "@/components/section-intro";
import { cn } from "@/lib/utils";

const values = [
  {
    title: "Reliability",
    body: "Work that holds up long after we've left site.",
  },
  {
    title: "Innovation",
    body: "Modern technology applied practically.",
  },
  {
    title: "Professionalism",
    body: "Clear communication, start to finish.",
  },
  {
    title: "Results-driven",
    body: "Measured by the outcome, not the effort.",
  },
];

const ticker = [
  "Powering smarter spaces",
  "Electrical",
  "Solar",
  "Security",
  "Automation",
  "Est. 2026",
];

export function About() {
  return (
    <section
      id="about"
      className="light-section relative isolate overflow-hidden border-t border-[#111]/10"
    >
      <Container className="relative z-10 py-20 sm:py-24 lg:py-28">
        <SectionIntro
          label="About AEES"
          title="Technology-driven, built around people."
          body="AEES brings electrical, solar, security and automation under one roof — one team accountable for the systems that keep a property running."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <ParallaxPortrait />
          </Reveal>

          <div className="lg:col-span-7 lg:pt-2">
            <Reveal delay={80}>
              <p className="max-w-[30ch] text-[23px] font-normal leading-[1.3] tracking-[-0.025em] text-[#111] sm:text-[27px]">
                AEES is a technology-driven solutions company bringing modern
                electrical technologies, renewable energy, security systems, and
                smart automation together.
              </p>
              <p className="mt-5 max-w-[54ch] text-[14.5px] font-normal leading-[1.7] text-[#111]/55">
                We design integrated solutions tailored to the needs of
                individuals, businesses, and residential clients — not
                one-size-fits-all packages. Every engagement is guided by the
                same four values that built the company, and by a single goal:
                spaces that are safer, smarter, more efficient, and more
                sustainable.
              </p>
            </Reveal>

            <div className="mt-10">
              {values.map((value, index) => (
                <Reveal key={value.title} delay={index * 60}>
                  <div className="group/value relative flex items-baseline gap-4 border-t border-[#111]/15 py-5 last:border-b sm:gap-6">
                    <span className="font-sans text-[11px] font-medium tracking-[0.16em] text-[#111]/40 transition-colors duration-300 group-hover/value:text-[#F7941D]">
                      0{index + 1}
                    </span>
                    <div className="flex flex-1 flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-[19px] font-medium tracking-[-0.02em] text-[#111] transition-transform duration-500 group-hover/value:translate-x-1">
                        {value.title}
                      </h3>
                      <p className="text-[13px] font-normal leading-[1.55] text-[#111]/50 sm:max-w-[30ch] sm:text-right">
                        {value.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                  href="/appointment"
                  className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#111] px-6 text-[13.5px] font-medium text-[#EBEFE5] transition-colors duration-300 hover:bg-[#0B2546]"
                >
                  Book a site visit
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
                <p className="text-[12.5px] font-normal text-[#111]/45">
                  Electrical · Solar · Security · Automation
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>

      <div
        className="relative z-10 mt-16 overflow-hidden border-y border-[#111]/15 py-5 sm:mt-20"
        aria-hidden="true"
      >
        <div className="marquee-mask">
          <div className="marquee-track flex items-center">
            {[0, 1].map((group) => (
              <div key={group} className="flex shrink-0 items-center">
                {ticker.map((item, index) => (
                  <div key={`${group}-${item}`} className="flex items-center">
                    <span
                      className={cn(
                        "ticker-word px-5 sm:px-8",
                        index % 2 === 0 ? "text-[#111]" : "ticker-outline",
                      )}
                    >
                      {item}
                    </span>
                    <StarMark className="h-4 w-4 shrink-0 text-[#F7941D] sm:h-6 sm:w-6" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
