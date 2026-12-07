import Image from "next/image";

import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";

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

export function About() {
  return (
    <section
      id="about"
      className="section-shell relative isolate overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div className="section-grid pointer-events-none absolute inset-0 -z-10" />

      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div
              id="founder"
              className="relative aspect-[4/4.4] scroll-mt-28 overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] sm:aspect-square lg:aspect-[4/4.6]"
            >
              <Image
                src="/images/aees/founder.webp"
                alt="Adeleye Eyitayo, founder of AEES, on site in an electrical control room"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                unoptimized
                className="object-cover object-top"
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,12,0)_45%,rgba(4,10,12,0.55)_72%,rgba(4,10,12,0.94)_100%)]"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#F7941D]">
                  Est. 2026 · Founder
                </p>
                <p className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-white">
                  Adeleye Eyitayo
                </p>
                <p className="mt-1 text-[13px] font-normal text-white/55">
                  Founder, AEES
                </p>
                <p className="mt-4 text-[13px] font-normal leading-[1.5] text-white/75">
                  “Powering Smarter Spaces.”
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="section-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F7941D]" />
              About AEES
            </p>
            <h2 className="mt-5 max-w-[640px] text-[34px] font-medium leading-[1.1] tracking-[-0.035em] text-white sm:text-[42px]">
              Technology-driven solutions for safer, smarter spaces.
            </h2>

            <div className="mt-6 flex max-w-[680px] flex-col gap-4 text-[15px] font-normal leading-[1.7] text-white/60">
              <p>
                AEES is a technology-driven solutions company bringing together
                modern electrical technologies, renewable energy, security
                systems, and smart automation under one roof. We design
                integrated solutions tailored to the needs of individuals,
                businesses, and residential clients — not one-size-fits-all
                packages.
              </p>
              <p>
                Every engagement is guided by the same four values that built
                the company, and by a single goal: spaces that are safer,
                smarter, more efficient, and more sustainable.
              </p>
            </div>

            <div className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="border-t border-white/10 pt-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#F7941D]">
                      0{index + 1}
                    </span>
                    <h3 className="text-[15px] font-medium tracking-[-0.01em] text-white">
                      {value.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[13.5px] font-normal leading-[1.6] text-white/50">
                    {value.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="inline-flex items-center rounded-full border border-[#F7941D]/35 bg-[#F7941D]/10 px-3.5 py-1.5 text-[12px] font-medium text-[#F7941D]">
                Est. 2026
              </span>
              <span className="text-[13px] font-normal text-white/45">
                Founded by Adeleye Eyitayo · Electrical · Solar · Security ·
                Automation
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
