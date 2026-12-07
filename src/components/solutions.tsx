"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionPill, StarMark } from "@/components/section-intro";
import { cn } from "@/lib/utils";

const solutions = [
  {
    title: "Electrical",
    items: [
      "House wiring",
      "DB installation",
      "Lighting installation",
      "Electrical fault diagnosis",
      "Maintenance & repairs",
    ],
  },
  {
    title: "Solar",
    items: [
      "Solar panel installation",
      "Inverter systems",
      "Battery backup",
      "Solar CCTV",
      "System maintenance",
    ],
  },
  {
    title: "Security",
    items: [
      "CCTV installation",
      "Solar CCTV",
      "Remote monitoring",
      "Security lighting",
      "Access control",
    ],
  },
  {
    title: "Smart Home",
    items: [
      "Smart lighting",
      "Smart switches",
      "Automated gates",
      "Smart security",
      "Home automation",
    ],
  },
];

export function Solutions() {
  const [active, setActive] = useState(0);

  function activate(index: number) {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      setActive(index);
    }
  }

  return (
    <section
      id="solutions"
      className="light-section relative isolate overflow-hidden border-t border-[#111]/10"
    >
      <Container className="relative z-10 py-20 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-[14vh] lg:col-span-5 lg:self-start">
            <Reveal>
              <SectionPill>Our solutions</SectionPill>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="reveal-clip mt-6 max-w-[13ch] text-[38px] font-medium leading-[1.02] tracking-[-0.045em] text-[#111] sm:text-[48px] lg:text-[54px]">
                A closer look at what we install.
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-5 max-w-[36ch] text-[15px] font-normal leading-[1.65] text-[#111]/55">
                Each service area breaks down into the specific work we do on
                site — so you know exactly what to expect before we arrive.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="relative mt-10 grid max-w-[320px] grid-cols-2 gap-8 border-t border-[#111]/15 pt-6">
                <div>
                  <p className="text-[44px] font-medium leading-none tracking-[-0.045em] text-[#111]">
                    04
                  </p>
                  <p className="mt-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#111]/45">
                    Disciplines
                  </p>
                </div>
                <div>
                  <p className="text-[44px] font-medium leading-none tracking-[-0.045em] text-[#111]">
                    20
                  </p>
                  <p className="mt-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#111]/45">
                    Capabilities
                  </p>
                </div>
                <StarMark className="absolute right-0 top-7 h-5 w-5 text-[#F7941D]" />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            {solutions.map((solution, index) => {
              const isActive = active === index;

              return (
                <div
                  key={solution.title}
                  className={cn(
                    "solution-row group/row relative border-t border-[#111]/15 last:border-b",
                    isActive ? "bg-[#0B2546] text-white" : "text-[#111]",
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setActive(isActive ? -1 : index)}
                      onPointerEnter={() => activate(index)}
                      aria-expanded={isActive}
                      aria-controls={`solution-panel-${index}`}
                      className="relative z-10 flex w-full cursor-pointer items-center gap-4 px-4 py-5 text-left sm:gap-6 sm:px-6 sm:py-6"
                    >
                      <span
                        className={cn(
                          "font-mono text-[10.5px] tracking-[0.18em] transition-colors duration-300",
                          isActive ? "text-[#F7941D]" : "text-[#111]/40",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="flex-1 text-[24px] font-medium leading-none tracking-[-0.03em] sm:text-[31px]">
                        {solution.title}
                      </span>

                      <StarMark
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-700",
                          isActive
                            ? "rotate-90 text-[#F7941D]"
                            : "text-[#111]/30 group-hover/row:rotate-45",
                        )}
                      />

                      <span
                        className={cn(
                          "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                          isActive
                            ? "border-transparent bg-[#F7941D] text-[#0B2546]"
                            : "border-[#111]/20 text-[#111]",
                        )}
                        aria-hidden="true"
                      >
                        <span className="absolute h-px w-3 bg-current" />
                        <span
                          className={cn(
                            "absolute h-3 w-px bg-current transition-transform duration-300",
                            isActive ? "scale-y-0" : "scale-y-100",
                          )}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`solution-panel-${index}`}
                    inert={!isActive}
                    className={cn(
                      "relative z-10 grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-white/12 px-4 pb-6 pt-5 sm:px-6">
                        <ul className="grid gap-x-8 sm:grid-cols-2">
                          {solution.items.map((item, itemIndex) => (
                            <li
                              key={item}
                              className="flex items-center gap-3 border-b border-white/10 py-2.5 text-[13px] font-normal leading-[1.4] text-white/70"
                            >
                              <span className="font-mono text-[9.5px] tracking-[0.12em] text-[#F7941D]">
                                {String(itemIndex + 1).padStart(2, "0")}
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>

                        <Link
                          href="/appointment"
                          className="group/link mt-5 inline-flex items-center gap-2 text-[12.5px] font-medium text-[#F7941D]"
                        >
                          <span className="border-b border-[#F7941D]/35 pb-0.5 transition-colors duration-300 group-hover/link:border-[#F7941D]">
                            Discuss {solution.title.toLowerCase()} with our team
                          </span>
                          <ArrowUpRight
                            size={13}
                            strokeWidth={1.9}
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "pointer-events-none absolute inset-0 card-dots transition-opacity duration-500",
                      isActive ? "opacity-25" : "opacity-0",
                    )}
                    aria-hidden="true"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
