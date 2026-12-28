import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectsBento from "@/components/ProjectsBento";
import CraftLab from "@/components/CraftLab";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import { profile, socialLinks } from "@/data/portfolio";

export const metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.url,
  jobTitle: profile.role,
  email: profile.email,
  sameAs: socialLinks.map((link) => link.url),
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.city,
    addressCountry: "TR",
  },
};
export default function Home() {
  return (
    <>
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
    </>
  );
}
