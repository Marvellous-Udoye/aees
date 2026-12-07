import { Hero } from "@/components/hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SubscribeCta } from "@/components/subscribe-cta";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Testimonials />
        <SubscribeCta />
      </main>
      <SiteFooter />
    </>
  );
}
