import Link from "next/link";
import {
  CalendarDays,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { Brand } from "@/components/brand";

const columns: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Services",
    links: [
      { label: "Electrical Installation", href: "/#services" },
      { label: "Solar & Inverter", href: "/#services" },
      { label: "CCTV & Security", href: "/#services" },
      { label: "Smart Automation", href: "/#services" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Solutions", href: "/#solutions" },
      { label: "Founder", href: "/#founder" },
      { label: "Book Appointment", href: "/appointment" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Call us", href: "tel:+2347062692654" },
      { label: "Email us", href: "mailto:aees.services@gmail.com" },
      { label: "WhatsApp", href: "https://wa.me/2347062692654" },
      { label: "Book a visit", href: "/appointment" },
    ],
  },
];

const contactIcons = [
  {
    label: "Call AEES",
    href: "tel:+2347062692654",
    icon: <Phone size={17} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    label: "Email AEES",
    href: "mailto:aees.services@gmail.com",
    icon: <Mail size={17} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    label: "Message AEES on WhatsApp",
    href: "https://wa.me/2347062692654",
    icon: <MessageCircle size={17} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    label: "Book an appointment with AEES",
    href: "/appointment",
    icon: <CalendarDays size={17} strokeWidth={1.8} aria-hidden="true" />,
  },
];

function LinkColumn({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-5 text-[14px] font-semibold text-[#0A0A0A]">
        {heading}
      </h3>
      <ul className="flex flex-col gap-3.5">
        {links.map((link) => {
          const isInternal = link.href.startsWith("/");

          return (
            <li key={link.label}>
              {isInternal ? (
                <Link
                  href={link.href}
                  className="text-[13px] font-normal text-[#71717A] transition-colors duration-200 hover:text-[#0A0A0A]"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  href={link.href}
                  className="text-[13px] font-normal text-[#71717A] transition-colors duration-200 hover:text-[#0A0A0A]"
                >
                  {link.label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <div className="flex items-center justify-center">
      <footer className="w-full  bg-white px-6 py-10 md:px-12 md:py-12 lg:px-[72px] lg:py-[56px]">
        <div className="mb-12 flex flex-col justify-between gap-12 lg:flex-row lg:gap-8">
          <div className="w-full lg:w-[40%]">
            <div className="flex items-center gap-3">
              <Brand
                className="text-[#0A0A0A]"
                markClassName="h-7 w-7"
                wordClassName="text-[20px]"
              />
            </div>

            <p className="mb-6 mt-5 max-w-[340px] text-[13px] leading-[1.6] text-[#71717A]">
              AEES is a technology-driven solutions company bringing together
              electrical, solar, security, and automation under one roof.
            </p>

            <div className="flex items-center gap-4">
              {contactIcons.map((contact) => {
                const isInternal = contact.href.startsWith("/");

                return isInternal ? (
                  <Link
                    key={contact.label}
                    href={contact.href}
                    aria-label={contact.label}
                    className="text-[#0A0A0A] transition-opacity duration-200 hover:opacity-70"
                  >
                    {contact.icon}
                  </Link>
                ) : (
                  <a
                    key={contact.label}
                    href={contact.href}
                    aria-label={contact.label}
                    className="text-[#0A0A0A] transition-opacity duration-200 hover:opacity-70"
                  >
                    {contact.icon}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-8 sm:grid-cols-3 lg:w-1/2 lg:gap-4">
            {columns.map((column) => (
              <LinkColumn
                key={column.heading}
                heading={column.heading}
                links={column.links}
              />
            ))}
          </div>
        </div>

        <hr className="mb-6 w-full border-[#F4F4F5]" />

        <div className="flex flex-col-reverse items-start justify-between gap-4 md:flex-row md:items-center">
          <p className="text-[13px] font-normal text-[#71717A]">
            © {year} AEES. All rights reserved.
          </p>

          <p className="text-[13px] font-normal text-[#71717A]">
            Powering Smarter Spaces.
          </p>
        </div>
      </footer>
    </div>
  );
}
