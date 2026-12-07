import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const instrumentSans = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--font-instrument-sans",
  weight: "400 700",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AEES - Electrical, Solar, Security & Automation",
    template: "%s | AEES",
  },
  description:
    "AEES designs and installs the systems that keep modern homes and businesses running — dependable power, clean solar energy, watchful security, and smart automation, delivered by one team you can call.",
  keywords: [
    "AEES",
    "electrical installation",
    "solar and inverter",
    "CCTV and security",
    "smart home automation",
    "Nigeria",
  ],
  openGraph: {
    title: "AEES - Electrical, Solar, Security & Automation",
    description:
      "Powering smarter spaces, from the wiring up. Electrical, solar, security, and automation delivered by one reliable team.",
    siteName: "AEES",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#060f1f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body
        className={`${instrumentSans.variable} bg-[#050d0f] font-sans text-white antialiased`}
      >
        {children}
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
      </body>
    </html>
  );
}
