"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { Brand } from "@/components/brand";
import { Container } from "@/components/container";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Solutions", href: "/#solutions" },
  { label: "About", href: "/#about" },
  { label: "Founder", href: "/#founder" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (wasOpen.current && !open) {
      toggleRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <Container>
        <nav
          className="flex h-[76px] items-center justify-between lg:grid lg:h-[88px] lg:grid-cols-[1fr_auto_1fr]"
          aria-label="Primary"
        >
          <Link
            href="/"
            aria-label="AEES home"
            className="fade justify-self-start"
            style={{ "--fd": "0.25s" } as CSSProperties}
          >
            <Brand className="text-white" wordClassName="text-[21px] sm:text-[22px]" />
          </Link>

          <div
            className="fade hidden items-center gap-8 lg:flex"
            style={{ "--fd": "0.35s" } as CSSProperties}
          >
            {navLinks.map((link) => {
              const isActive = link.href === "/" && pathname === "/";

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="nav-link text-[14px] font-normal text-white/80 hover:text-white"
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div
            className="fade hidden justify-self-end lg:flex"
            style={{ "--fd": "0.45s" } as CSSProperties}
          >
            <Link href="/appointment" className="hero-btn hero-btn-solid nav-cta">
              Book an Appointment
              <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="burger fade flex h-10 w-10 items-center justify-center justify-self-end rounded-full border border-white/20 bg-white/[0.07] backdrop-blur-md lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            style={{ "--fd": "0.35s" } as CSSProperties}
          >
            <span className="burger-lines flex flex-col items-center gap-[4.5px]">
              <span />
              <span />
            </span>
          </button>
        </nav>
      </Container>

      <div
        id="mobile-menu"
        className={`mobile-menu fixed inset-0 z-50 flex flex-col bg-[#061012]/95 backdrop-blur-2xl lg:hidden ${
          open ? "is-open" : ""
        }`}
        aria-hidden={!open}
      >
        <Container className="flex h-[76px] shrink-0 items-center justify-between">
          <Brand className="text-white" wordClassName="text-[21px]" />
          <button
            ref={closeRef}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.07]"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 3l10 10M13 3L3 13"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </Container>

        <Container className="flex flex-1 flex-col justify-between pb-9 pt-8">
          <div className="flex flex-col">
            {navLinks.map((link, index) => (
              <Link
                key={link.label}
                href={link.href}
                className="menu-item flex items-baseline justify-between border-b border-white/10 py-4 text-[30px] font-medium tracking-[-0.03em] text-white"
                style={{ "--i": index } as CSSProperties}
                onClick={() => setOpen(false)}
              >
                {link.label}
                <span className="text-[11px] font-normal tracking-[0.12em] text-white/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </Link>
            ))}
          </div>

          <div className="menu-item" style={{ "--i": navLinks.length } as CSSProperties}>
            <Link
              href="/appointment"
              className="hero-btn hero-btn-solid w-full justify-between"
              onClick={() => setOpen(false)}
            >
              Book an Appointment
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <p className="mt-5 text-center text-[12px] font-normal text-white/45">
              Powering smarter spaces.
            </p>
          </div>
        </Container>
      </div>
    </header>
  );
}
