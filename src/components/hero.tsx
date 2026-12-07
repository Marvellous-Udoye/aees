import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/container";
import { WordReveal } from "@/components/word-reveal";

const HERO_IMAGE = "/images/aees/hero.webp";

const HERO_BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAQTGF2YzYzLjI0LjEwMAD/2wBDAAgQEBMQExYWFhYWFhoYGhsbGxoaGhobGxsdHR0iIiIdHR0bGx0dICAiIiUmJSMjIiMmJigoKDAwLi44ODpFRVP/xAByAAEBAQEBAQAAAAAAAAAAAAAGBAEAAwUBAQEBAQAAAAAAAAAAAAAAAAIBBAMQAAIBAwMBBQkBAQAAAAAAAAECEQMAIRIxBDITcVFhQgUzIoKykYHRckE0EQACAwEBAQAAAAAAAAAAAAAAAQIDETEhYf/AABEIABIAIAMBIgACEQADEQD/2gAMAwEAAhEDEQA/AOpUyd1i9ajyGqMtPs4AXq3k2MTkct3ohzUVS4mMkrOcRPdbOqtAguTXwYCsCpiGgMQCN42n/bdl0sxamboQ99NHFrq7pU04gjT4Gf1cVbjso2v2pmkqjTVZNSmYL7jb02HNfnL2ml2dSxJBOoxPgcgHyt13trHv0M4eilkUcKk2katZ+KBP33uUVHnqbJzk5u5v+Cl/Zv5i7/m8sunRCHmsUqQpKjQuBgdPlYZWJ1SSe8239oe9+RfpsKnqu19JLh//2Q==";

const TITLE_START = 0.62;
const TITLE_STEP = 0.075;
const TITLE_WORDS = 6;
const SUB_START = TITLE_START + TITLE_WORDS * TITLE_STEP + 0.12;
const SUB_STEP = 0.024;

const values = [
  "Reliability",
  "Innovation",
  "Professionalism",
  "Results-driven",
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden"
    >
      <div
        className="hero-media absolute inset-0 -z-20 overflow-hidden bg-[#0a1417] bg-cover bg-center"
        style={{ backgroundImage: `url("${HERO_BLUR}")` }}
      >
        <Image
          src={HERO_IMAGE}
          alt="Modern AEES smart home at dusk with warm interior lighting"
          fill
          priority
          sizes="100vw"
          unoptimized
          placeholder="blur"
          blurDataURL={HERO_BLUR}
          className="object-cover object-center"
        />
      </div>

      <div className="hero-shade pointer-events-none absolute inset-0 -z-10" />
      <div className="hero-grain pointer-events-none absolute inset-0 -z-10" />

      <Container className="relative z-10 flex flex-1 flex-col justify-end pb-9 pt-28 sm:pb-11 lg:pb-12">
        <div className="max-w-[820px]">
          <div
            className="fade inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.07] py-1.5 pl-1.5 pr-4 backdrop-blur-md"
            style={{ "--fd": "0.5s" } as CSSProperties}
          >
            <span className="rounded-full bg-[#F7941D] px-3 py-[5px] text-[11.5px] font-semibold leading-none tracking-[0.01em] text-[#071012]">
              AEES
            </span>
            <span className="text-[14px] font-normal leading-none text-white/85">
              Powering smarter spaces since 2026
            </span>
          </div>

          <h1 className="mt-6 text-[42px] font-medium leading-[1.08] tracking-[-0.038em] text-white sm:mt-7">
            <WordReveal
              lines={["Powering smarter spaces,", "from the wiring up."]}
              start={TITLE_START}
              step={TITLE_STEP}
            />
          </h1>

          <p className="mt-5 text-[15px] font-normal leading-[1.65] text-white/75 sm:mt-6">
            <WordReveal
              lines={[
                "AEES designs and installs the systems that keep modern homes and",
                "businesses running — dependable power, clean solar energy, watchful",
                "security, and smart automation, delivered by one team you can call.",
              ]}
              start={SUB_START}
              step={SUB_STEP}
            />
          </p>

          <div
            className="fade mt-8 flex flex-wrap items-center gap-3 sm:mt-9"
            style={{ "--fd": "1.05s" } as CSSProperties}
          >
            <Link href="/appointment" className="hero-btn hero-btn-solid">
              Book an Appointment
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <a href="#services" className="hero-btn hero-btn-ghost">
              Explore Services
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          <div
            className="fade mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-12"
            style={{ "--fd": "1.22s" } as CSSProperties}
          >
            {values.map((value) => (
              <span
                key={value}
                className="inline-flex items-center gap-2 text-[13px] font-normal text-white/70"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#F7941D]" />
                {value}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
