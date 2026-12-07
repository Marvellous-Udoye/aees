import type { ReactNode } from "react";
import { Zap } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function SectionPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full border border-[#111]/20 py-1.5 pl-1.5 pr-4">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#111] text-[#EBEFE5]">
        <Zap size={11} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="text-[10.5px] font-medium uppercase leading-none tracking-[0.2em] text-[#111]/65">
        {children}
      </span>
    </span>
  );
}

export function StarMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path
        d="M12 0c.66 6.4 5.6 11.34 12 12-6.4.66-11.34 5.6-12 12-.66-6.4-5.6-11.34-12-12C6.4 11.34 11.34 6.4 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SectionIntro({
  label,
  title,
  body,
  aside,
}: {
  label: string;
  title: string;
  body: string;
  aside?: ReactNode;
}) {
  return (
    <div className="grid gap-8 border-t border-[#111]/15 pt-6 lg:grid-cols-12 lg:items-end lg:gap-10">
      <div className="lg:col-span-8">
        <Reveal>
          <SectionPill>{label}</SectionPill>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="reveal-clip mt-6 max-w-[17ch] text-[38px] font-medium leading-[1.02] tracking-[-0.045em] text-[#111] sm:text-[48px] lg:text-[58px]">
            {title}
          </h2>
        </Reveal>
      </div>

      <Reveal delay={160} className="lg:col-span-4 lg:pb-1.5">
        <p className="max-w-[38ch] text-[15px] font-normal leading-[1.65] text-[#111]/55">
          {body}
        </p>
        {aside}
      </Reveal>
    </div>
  );
}
