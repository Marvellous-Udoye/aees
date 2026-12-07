import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";

import { Container } from "@/components/container";
import { WordReveal } from "@/components/word-reveal";

/**
 * Original Scene AI source (20 MB PNG), optimized to a local WebP:
 * https://cdn.sceneai.art/Hero%20Section%20Video/802fa01f-44ef-4ab4-ac73-62015fe06eef.png
 */
const HERO_IMAGE = "/images/hero-bg.jpg";

const HERO_BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm7/2wBDARMUFBsXGzQdHTRuST5Jbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm7/wAARCAAYACADASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAMEAgEF/8QAJBAAAgICAAYCAwAAAAAAAAAAAQIDEQAEEhQhMUFCE2EyUZH/xAAWAQEBAQAAAAAAAAAAAAAAAAACAwH/xAAZEQEAAwEBAAAAAAAAAAAAAAABAAIRAyH/2gAMAwEAAhEDEQA/ALZpIoEUyWAfNYpZ4XNJZJ7ZqWdVUxyDiXz9YrTSCOX5Fa+tgg9spa6ekytRcZvmI1NFW/mLk2UI6K2dMes7lnVzfW7xMq68b3GeEEexza9NcyG3PDdkCiQcTbEzAnsFN5RrSxVbbMq/QrDDBeumR0cZbzIMAEGwoYD3W7zxd2TYf80Vx+0NYYZLnQFleipP/9k=";

const TITLE_START = 0.62;
const TITLE_STEP = 0.075;
const TITLE_WORDS = 6;
const SUB_START = TITLE_START + TITLE_WORDS * TITLE_STEP + 0.12;
const SUB_STEP = 0.024;

const patients = [
  {
    src: "https://cdn.sceneai.art/Only%20man%20image/0ccd6017-25fc-493b-abdf-321915dde101.jpg",
    alt: "Healcure patient portrait",
  },
  {
    src: "https://cdn.sceneai.art/Only%20man%20image/7e1339ef-7a01-4979-93c8-21d97af291ee.webp",
    alt: "Healcure patient portrait",
  },
  {
    src: "https://cdn.sceneai.art/Image%20for%20any%20section/2d8032d8-c1cd-4827-84db-0aeba1109c1b.jpg",
    alt: "Healcure patient portrait",
  },
  {
    src: "https://cdn.sceneai.art/Image%20for%20any%20section/470b31f2-d1b5-4730-96a2-aca680204172.jpg",
    alt: "Healcure patient portrait",
  },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden"
    >
      <div
        className="hero-media absolute inset-0 -z-20 overflow-hidden bg-[#0a1417] bg-cover bg-[position:58%_50%]"
        style={{ backgroundImage: `url("${HERO_BLUR}")` }}
      >
        <Image
          src={HERO_IMAGE}
          alt="Modern Healcure medical centre at dusk, with warm light glowing through its glass facade"
          fill
          priority
          sizes="100vw"
          unoptimized
          placeholder="blur"
          blurDataURL={HERO_BLUR}
          className="object-cover object-[58%_50%]"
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
            <span className="rounded-full bg-[#eef2ee] px-3 py-[5px] text-[11.5px] font-medium leading-none tracking-[0.01em] text-[#071012]">
              Trusted
            </span>
            <span className="text-[14px] font-normal leading-none text-white/85">
              20,000+ Patients Worldwide
            </span>
          </div>

          <h1 className="mt-6 text-[42px] font-medium leading-[1.08] tracking-[-0.038em] text-white sm:mt-7">
            <WordReveal
              lines={["Healthcare for Good", "Today. Tomorrow. Always."]}
              start={TITLE_START}
              step={TITLE_STEP}
            />
          </h1>

          <p className="mt-5 text-[15px] font-normal leading-[1.65] text-white/75 sm:mt-6">
            <WordReveal
              lines={[
                "Take charge of your well-being and explore the many",
                "advantages of modern healthcare through our trusted platform.",
              ]}
              start={SUB_START}
              step={SUB_STEP}
            />
          </p>

          <div
            className="fade mt-8 flex flex-wrap items-center gap-3 sm:mt-9"
            style={{ "--fd": "1.05s" } as CSSProperties}
          >
            <a href="#appointment" className="hero-btn hero-btn-solid">
              Book An Appointment
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a href="#about" className="hero-btn hero-btn-ghost">
              About Us
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          <div
            className="fade mt-10 flex flex-wrap items-center gap-x-5 gap-y-4 sm:mt-12"
            style={{ "--fd": "1.22s" } as CSSProperties}
          >
            <div className="flex -space-x-2.5">
              {patients.map((patient) => (
                <Image
                  key={patient.src}
                  src={patient.src}
                  alt={patient.alt}
                  width={80}
                  height={80}
                  unoptimized
                  loading="eager"
                  className="avatar relative h-9 w-9 rounded-full border-2 border-[#e9edec] bg-white/10 object-cover shadow-[0_4px_14px_rgba(0,0,0,0.35)]"
                />
              ))}
            </div>

            <div className="hidden h-9 w-px bg-white/15 sm:block" />

            <div>
              <div
                className="flex items-center gap-[3px]"
                role="img"
                aria-label="Rated 5 out of 5 stars"
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={13}
                    strokeWidth={1}
                    fill="#F2C879"
                    className="text-[#F2C879]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-1.5 text-[13px] font-normal leading-none text-white/60">
                Baser on{" "}
                <span className="font-medium text-white/90">20K+</span> Reviews
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
