import { Github, Instagram, Linkedin } from "lucide-react";

const productLinks = ["Features", "Pricing", "Integrations", "Changelog"];
const resourceLinks = ["Documentation", "Tutorials", "Blog", "Support"];
const companyLinks = ["About", "Careers", "Contact", "Partners"];

const legalLinks = ["Privacy Policy", "Terms of Service", "Cookies Settings"];

const socialLinks = [
  {
    label: "Designy on X",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    label: "Designy on Instagram",
    href: "#",
    icon: <Instagram size={17} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    label: "Designy on LinkedIn",
    href: "#",
    icon: <Linkedin size={17} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    label: "Designy on GitHub",
    href: "#",
    icon: <Github size={17} strokeWidth={1.8} aria-hidden="true" />,
  },
];

function LinkColumn({
  heading,
  links,
}: {
  heading: string;
  links: string[];
}) {
  return (
    <div>
      <h3 className="mb-5 text-[14px] font-semibold text-[#0A0A0A]">
        {heading}
      </h3>
      <ul className="flex flex-col gap-3.5">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-[13px] font-normal text-[#71717A] transition-colors duration-200 hover:text-[#0A0A0A]"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-[#FAFAFA] p-4 md:p-8 lg:p-12">
      <footer className="w-full max-w-[1100px] rounded-[28px] border border-[#F9FAFB] bg-white px-6 py-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] md:px-12 md:py-12 lg:px-[72px] lg:py-[56px]">
        <div className="mb-12 flex flex-col justify-between gap-12 lg:flex-row lg:gap-8">
          <div className="w-full lg:w-[40%]">
            <div className="flex items-center gap-3">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect width="24" height="24" rx="5" fill="#0A0A0A" />
                <path
                  d="M7 15.5 11.5 11M10 16.5 15.5 11M13.5 16.5 17 13"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-[19px] font-bold tracking-tight text-[#0A0A0A]">
                Designy
              </span>
            </div>

            <p className="mb-6 mt-5 max-w-[340px] text-[13px] leading-[1.6] text-[#71717A]">
              Designy empowers teams to transform raw data into clear,
              compelling visuals — making insights easier to share, understand,
              and act on.
            </p>

            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-[#0A0A0A] transition-opacity duration-200 hover:opacity-70"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-8 sm:grid-cols-3 lg:w-1/2 lg:gap-4">
            <LinkColumn heading="Product" links={productLinks} />
            <LinkColumn heading="Resources" links={resourceLinks} />
            <LinkColumn heading="Company" links={companyLinks} />
          </div>
        </div>

        <hr className="mb-6 w-full border-[#F4F4F5]" />

        <div className="flex flex-col-reverse items-start justify-between gap-4 md:flex-row md:items-center">
          <p className="text-[13px] font-normal text-[#71717A]">
            © {year} Designy. All rights reserved.
          </p>

          <nav
            aria-label="Legal"
            className="flex flex-wrap gap-4 text-[13px] font-normal text-[#71717A] md:gap-6"
          >
            {legalLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="underline decoration-[#E5E7EB] underline-offset-[4px] transition-colors duration-200 hover:text-[#0A0A0A] hover:decoration-[#0A0A0A]"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
