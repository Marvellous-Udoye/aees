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
    default: "Healcure — Healthcare for Good",
    template: "%s | Healcure",
  },
  description:
    "Take charge of your well-being and explore the many advantages of modern healthcare through our trusted platform.",
};

export const viewport: Viewport = {
  themeColor: "#050d0f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${instrumentSans.variable} bg-[#050d0f] font-sans text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
