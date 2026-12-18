import type { Metadata } from "next";
import { caseStudies, education, profile, roles, services, toolkit } from "@/app/data/profile";
import { siteUrl, yearsOfExperience } from "@/lib/site";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Hero from "@/components/sections/Hero";
import Brands from "@/components/sections/Brands";
import Work from "@/components/sections/Work";
import Services from "@/components/sections/Services";
import Experience from "@/components/sections/Experience";
import Background from "@/components/sections/Background";
import Contact from "@/components/sections/Contact";
import Motion from "@/components/motion/Motion";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

function structuredData() {
  const personId = `${siteUrl}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        jobTitle: profile.role,
        description: profile.intro,
        url: siteUrl,
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.address.locality,
          addressRegion: profile.address.region,
          addressCountry: profile.address.country,
        },
        sameAs: [profile.github, profile.linkedin],
        worksFor: { "@type": "Organization", name: roles[0].company },
        alumniOf: { "@type": "CollegeOrUniversity", name: education.institution },
        hasCredential: education.certifications.map((name) => ({
          "@type": "EducationalOccupationalCredential",
          name,
        })),
        knowsAbout: toolkit.flatMap((group) => group.items),
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.title, description: service.description },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: profile.name,
        author: { "@id": personId },
      },
      {
        "@type": "ItemList",
        name: "Selected work",
        itemListElement: caseStudies.map((study, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: study.title,
            description: study.summary,
            creator: { "@id": personId },
            keywords: study.stack.join(", "),
          },
        })),
      },
    ],
  };
}

export default function Home() {
  const years = yearsOfExperience();
  // Escape "<" so content can never close the script tag early.
  const jsonLd = JSON.stringify(structuredData()).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Header />
      <main id="main">
        <Hero />
        <Brands />
        <Work />
        <Services />
        <Experience years={years} />
        <Background />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
