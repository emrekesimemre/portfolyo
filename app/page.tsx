import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectsBento from "@/components/ProjectsBento";
import CraftLab from "@/components/CraftLab";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import { LanguageProvider } from "@/components/LanguageProvider";
import {
  profile,
  serviceAreas,
  regionalContent,
  regions,
  socialLinks,
} from "@/data/portfolio";

export const metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": profile.url + "/#person",
  name: profile.name,
  url: profile.url + "/",
  jobTitle: profile.role,
  email: profile.email,
  sameAs: socialLinks.map((link) => link.url),
  makesOffer: {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: regionalContent[regions[0].slug].title,
      url: `${profile.url}/${regions[0].slug}/`,
      areaServed: serviceAreas,
      provider: { "@id": profile.url + "/#person" },
    },
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.city,
    addressCountry: "TR",
  },
};
export default function Home() {
  return (
    <LanguageProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main id="top" aria-labelledby="headline" tabIndex={-1} className="wrap">
        <Hero />
        <ProjectsBento />
        <CraftLab />
        <Experience />
        <TechStack />
      </main>
      <Footer />
      <CommandPalette />
    </LanguageProvider>
  );
}
