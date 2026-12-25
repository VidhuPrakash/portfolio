import type { Metadata } from "next";
import Journey from "@/components/Journey";
import Motion from "@/components/Motion";
import { journey, journeyPage, personalInfo, seo } from "@/lib/data";
import "./journey.css";

const title = `${journeyPage.title} | ${personalInfo.name}`;
const site = seo.url;
const image = { url: "/opengraph-image.png", width: 1200, height: 630, alt: personalInfo.name };
const { description } = journeyPage;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/journey" },
  openGraph: { type: "profile", locale: "en_IN", url: "/journey", title, description, siteName: personalInfo.name, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${site}/journey`, url: `${site}/journey`, name: title, description, isPartOf: { "@id": `${site}/#website` }, about: { "@type": "Person", "@id": `${site}/#person`, name: personalInfo.name, url: site } },
    { "@type": "BreadcrumbList", itemListElement: [["Home", site], ["My journey", `${site}/journey`]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
  ],
};

export default function JourneyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Motion />
      <Journey chapters={journey} page={journeyPage} name={personalInfo.name} />
    </>
  );
}
