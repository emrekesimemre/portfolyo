import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectsBento from "@/components/ProjectsBento";
import CraftLab from "@/components/CraftLab";
import ArchiveAndExperience from "@/components/ArchiveAndExperience";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import { profile } from "@/data/portfolio";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: profile.email,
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
      <main id="top" tabIndex={-1} className="wrap">
        <Hero />
        <ProjectsBento />
        <CraftLab />
        <ArchiveAndExperience />
        <TechStack />
      </main>
      <Footer />
      <CommandPalette />
    </>
  );
}
