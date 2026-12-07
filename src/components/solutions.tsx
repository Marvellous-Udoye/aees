import {
  Check,
  House,
  ShieldCheck,
  Sun,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";

const solutions: {
  icon: LucideIcon;
  title: string;
  items: string[];
}[] = [
  {
    icon: Zap,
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
    icon: Sun,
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
    icon: ShieldCheck,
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
    icon: House,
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
  return (
    <section
      id="solutions"
      className="section-shell-alt relative isolate overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div className="section-grid pointer-events-none absolute inset-0 -z-10" />

      <Container>
        <Reveal className="max-w-[820px]">
          <p className="section-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F7941D]" />
            Our Solutions
          </p>
          <h2 className="mt-5 text-[34px] font-medium leading-[1.1] tracking-[-0.035em] text-white sm:text-[42px]">
            A closer look at what we install.
          </h2>
          <p className="mt-5 max-w-[700px] text-[15px] font-normal leading-[1.65] text-white/60">
            Each service area breaks down into the specific work we do on site —
            so you know exactly what to expect before we arrive.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;

            return (
              <Reveal
                key={solution.title}
                delay={index * 80}
                className="h-full"
              >
                <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[#F7941D]/40 hover:bg-white/[0.06]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#F7941D] transition-colors duration-300 group-hover:border-[#F7941D]/40 group-hover:bg-[#F7941D]/10">
                      <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.16em] text-white/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[20px] font-medium tracking-[-0.02em] text-white">
                    {solution.title}
                  </h3>

                  <ul className="mt-5 flex flex-col gap-3">
                    {solution.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] font-normal leading-[1.45] text-white/60"
                      >
                        <Check
                          size={14}
                          strokeWidth={1.9}
                          aria-hidden="true"
                          className="mt-[2px] shrink-0 text-[#F7941D]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
