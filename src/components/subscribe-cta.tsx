"use client";

import { useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";

import { WordReveal } from "@/components/word-reveal";

const BACKGROUND_VIDEO =
  "https://cdn.sceneai.art/Hero%20Section%20Video/adec243d-ffda-48cf-a8a8-26e6d6bcbe9b.mp4";

export function SubscribeCta() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="mx-auto w-full px-5 pb-16 pt-2 sm:px-8 sm:py-20 lg:px-11 lg:py-24 bg-[#EBEFE5]">
      <section
        id="subscribe"
        className="relative isolate flex h-[550px] w-full flex-col items-center justify-center overflow-hidden rounded-[30px] px-6 text-center sm:px-10"
      >
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          src={BACKGROUND_VIDEO}
          poster="/images/aees/subscribe-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,10,12,0.55)_0%,rgba(4,10,12,0.35)_45%,rgba(3,9,11,0.72)_100%)]"
          aria-hidden="true"
        />

        <h2 className="max-w-[720px] text-[30px] font-medium leading-[1.12] tracking-[-0.035em] text-white sm:text-[36px] md:text-[42px]">
          <WordReveal
            lines={["Powering smarter spaces,", "one update at a time."]}
            start={0.2}
            step={0.06}
          />
        </h2>

        <p
          className="fade mt-5 max-w-[560px] text-[15px] font-normal leading-[1.6] text-white/70"
          style={{ "--fd": "0.62s" } as CSSProperties}
        >
          <span className="sm:block">
            Get practical solar, security, and automation insights
          </span>{" "}
          <span className="sm:block">
            from the AEES team — straight to your inbox.
          </span>
        </p>

        <div
          className="fade mt-8 w-full max-w-[520px]"
          style={{ "--fd": "0.82s" } as CSSProperties}
        >
          {subscribed ? (
            <p
              role="status"
              className="text-[15px] font-normal text-white/85"
            >
              Thank you — you&apos;re on the list.
            </p>
          ) : (
            <form
              className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-1.5 sm:rounded-full sm:bg-white sm:p-1.5"
              onSubmit={(event) => {
                event.preventDefault();
                setSubscribed(true);
              }}
            >
              <label htmlFor="subscribe-email" className="sr-only">
                Email address
              </label>
              <input
                id="subscribe-email"
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="Enter your email address"
                className="h-12 w-full flex-1 rounded-full bg-white px-5 py-3 text-[15px] font-normal text-[#111111] outline-none placeholder:text-[#111111]/50 sm:h-11 sm:bg-transparent sm:px-4"
              />
              <button
                type="submit"
                className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-black px-6 text-[14px] font-medium text-white transition-[background-color,transform] duration-300 hover:bg-[#181A15] active:scale-[0.99] sm:h-11"
              >
                Subscribe
                <ArrowRight
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
