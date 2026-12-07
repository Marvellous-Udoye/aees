import { About } from "@/components/about";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Solutions } from "@/components/solutions";
import { SubscribeCta } from "@/components/subscribe-cta";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Solutions />
        <About />
        <Testimonials />
        <SubscribeCta />
      </main>
      <SiteFooter />
    </>
  );
}
