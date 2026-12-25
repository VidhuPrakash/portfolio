import Motion from "../components/Motion";
import ThemeToggle from "../components/ThemeToggle";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Band from "../components/Band";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Education from "../components/Education";
import Certificates from "../components/Certificates";
import Contact from "../components/Contact";
import Handwriting from "../components/Handwriting";
import IdeaPop from "../components/IdeaPop";
import { builds, education, experiences, faqs, personalInfo, seo, skillCategories } from "@/lib/data";

const { url: site, title, description } = seo;
const person = `${site}/#person`;
const profile = {
  "@type": "ProfilePage",
  url: site,
  name: title,
  mainEntity: {
    "@type": "Person",
    "@id": person,
    name: personalInfo.name,
    alternateName: personalInfo.fullName,
    jobTitle: personalInfo.title,
    description,
    url: site,
    image: `${site}/hero-1.webp`,
    email: `mailto:${personalInfo.email}`,
    address: { "@type": "PostalAddress", addressRegion: seo.region, addressCountry: seo.country },
    worksFor: { "@type": "Organization", name: experiences[0].company },
    alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })),
    knowsAbout: [...seo.knowsAbout, ...(skillCategories.find((c) => c.title === "AI / ML")?.skills ?? [])],
    sameAs: Object.values(personalInfo.social),
  },
};

// The freelance offer and the places it serves, so local searches can match it.
const service = {
  "@type": "Service",
  name: seo.service,
  serviceType: builds,
  url: site,
  provider: { "@id": person },
  areaServed: seo.areas.map(({ type, ...area }) => ({ "@type": type, ...area })),
};

const website = { "@type": "WebSite", "@id": `${site}/#website`, url: site, name: personalInfo.name, alternateName: personalInfo.fullName, publisher: { "@id": person } };
const jsonLd = { "@context": "https://schema.org", "@graph": [website, profile, service] };

// Matches the questions visible under Contact, so answer engines can read them as pairs.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};


export default function Home() {
  return (
    <>
      {/* Opening card, CSS only so it cannot get stuck. data-nosnippet keeps it out of search snippets. */}
      <div className="loader" aria-hidden="true" data-nosnippet="">
        <i /><i /><i /><i />
        <div className="loader-page">
          <Handwriting>
            <p>{personalInfo.loader}</p>
          </Handwriting>
        </div>
      </div>
      <Motion />
      <ThemeToggle />
      <Nav />
      <IdeaPop />
      <main className="gates">
        <Hero />
        <Band />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Certificates />
      </main>
      <Contact />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
