"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
  {
    name: "Tunde Bakare",
    title: "Homeowner, Lekki",
    image:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    quote:
      "“AEES rewired our home and set up the inverter system — we haven’t noticed a single outage since.”",
  },
  {
    name: "David Adeyemi",
    title: "Operations Manager, Victoria Island",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    quote:
      "“Their team handled our office CCTV, access control, and solar backup in one visit. Clean work, clear communication.”",
  },
  {
    name: "Emeka Nwosu",
    title: "Facility Manager, Abuja",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    quote:
      "“From the first site visit to the final handover, everything was planned. Our building is smarter and cheaper to run.”",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const previous = () =>
    setIndex((current) =>
      current === 0 ? testimonials.length - 1 : current - 1,
    );

  const next = () =>
    setIndex((current) => (current + 1) % testimonials.length);

  return (
    <section
      id="testimonials"
      className="testimonials flex flex-col items-center bg-[#EBEFE5] px-5 py-20 text-center sm:px-8 sm:py-24 lg:py-28"
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#4a4a45]">
        • Testimonials
      </p>

      <div key={index} className="mt-8 flex w-full flex-col items-center sm:mt-10">
        <blockquote className="mx-auto max-w-[1040px] font-sans text-[28px] font-medium leading-[1.25] tracking-[-0.03em] text-[#111111] sm:text-[36px] md:text-[44px] lg:text-[54px]">
          {active.quote.split(" ").map((word, wordIndex) => (
            <span key={`${word}-${wordIndex}`}>
              <span
                className="testimonial-word"
                style={{ "--i": wordIndex } as CSSProperties}
              >
                {word}
              </span>{" "}
            </span>
          ))}
        </blockquote>

        <div
          className="testimonial-fade mt-10 flex items-center gap-4 sm:mt-12"
          style={{ "--fd": "0.4s" } as CSSProperties}
        >
          <Image
            src={active.image}
            alt={`Portrait of ${active.name}`}
            width={112}
            height={112}
            unoptimized
            className="h-12 w-12 rounded-full object-cover sm:h-14 sm:w-14"
          />
          <div className="text-left">
            <p className="text-[17px] font-semibold leading-tight text-[#111111] sm:text-[18px]">
              {active.name}
            </p>
            <p className="mt-1 text-[13px] font-normal leading-tight text-[#111111]/50">
              {active.title}
            </p>
          </div>
        </div>
      </div>

      <div
        className="testimonial-fade mt-8 flex items-center justify-center gap-3"
        style={{ "--fd": "0.5s" } as CSSProperties}
      >
        <button
          type="button"
          onClick={previous}
          aria-label="Previous testimonial"
          className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-[#181A15] transition-[background-color,box-shadow] duration-300 hover:bg-black hover:shadow-[0_10px_26px_-10px_rgba(0,0,0,0.55)]"
        >
          <ArrowLeft
            size={20}
            strokeWidth={1.5}
            aria-hidden="true"
            className="text-[#A5E038] transition-transform duration-300 group-hover:-translate-x-1"
          />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-[#181A15] transition-[background-color,box-shadow] duration-300 hover:bg-black hover:shadow-[0_10px_26px_-10px_rgba(0,0,0,0.55)]"
        >
          <ArrowRight
            size={20}
            strokeWidth={1.5}
            aria-hidden="true"
            className="text-[#A5E038] transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>
      </div>
    </section>
  );
}
