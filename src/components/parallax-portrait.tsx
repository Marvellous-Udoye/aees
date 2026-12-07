"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export function ParallaxPortrait() {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const image = frame.querySelector("img");
    if (!image) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frameId = 0;

    const update = () => {
      frameId = 0;
      const rect = frame.getBoundingClientRect();
      const viewport = window.innerHeight;

      if (rect.bottom < 0 || rect.top > viewport) return;

      const progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
      const offset = Math.max(-1, Math.min(1, progress)) * -26;

      image.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0) scale(1.12)`;
    };

    const schedule = () => {
      if (!frameId) frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={frameRef}
      id="founder"
      className="relative aspect-[4/5] scroll-mt-28 overflow-hidden rounded-[28px] bg-[#0B2546]"
    >
      <Image
        src="/images/aees/founder.webp"
        alt="Adeleye Eyitayo, founder of AEES, on site in an electrical control room"
        fill
        sizes="(max-width: 1024px) 100vw, 40vw"
        unoptimized
        className="scale-[1.12] object-cover object-top will-change-transform"
      />

      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,12,0)_36%,rgba(4,10,12,0.18)_58%,rgba(4,10,12,0.9)_100%)]"
        aria-hidden="true"
      />

      <span className="absolute left-4 top-4 border-l border-t border-white/35 pl-2 pt-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-white/65">
        Est. 2026
      </span>

      <span className="absolute right-4 top-4 rounded-full border border-white/25 bg-black/25 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-white/75 backdrop-blur-sm">
        Founder
      </span>

      <span
        className="absolute inset-y-0 left-0 w-[3px] bg-[#F7941D]"
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <p className="text-[22px] font-medium tracking-[-0.03em] text-white sm:text-[24px]">
          Adeleye Eyitayo
        </p>
        <p className="mt-1 text-[12.5px] font-normal text-white/55">
          Founder, AEES
        </p>
        <p className="mt-4 max-w-[30ch] text-[13px] font-normal leading-[1.55] text-white/75">
          “Powering Smarter Spaces.”
        </p>
      </div>
    </div>
  );
}
