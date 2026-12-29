import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Approach } from "@/components/sections/Approach";
import { CareerMap } from "@/components/sections/CareerMap";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Recommendations } from "@/components/sections/Recommendations";
import { Skills } from "@/components/sections/Skills";
import { Welcome } from "@/components/sections/Welcome";
import { Work } from "@/components/sections/Work";
import { CommandMenu } from "@/components/ui/CommandMenu";
import { site } from "@/content/site";

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site.url,
  mainEntity: {
    "@type": "Person",
    name: site.name,
    jobTitle: site.jobTitle,
    url: site.url,
    address: site.city,
    sameAs: [site.linkedin, site.github].filter(Boolean).filter(Boolean),
  },
};

export default function Home() {
  return (
    <div className="portfolio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Welcome />
      <MotionProvider>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">
          <Hero />
          <Work />
          <Marquee />
          <Approach />
          <CareerMap />
          <Skills />
          <Recommendations />
          <Contact />
        </main>
        <Footer />
        <CommandMenu />
      </MotionProvider>
    </div>
  );
}
