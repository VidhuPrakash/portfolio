import { builds, certificates, companyProjects, education, experiences, faqs, personalInfo, personalProjects, seo, skillCategories } from "@/lib/data";

export const dynamic = "force-static";

/** A plain-text profile for language models, built from the same data the pages show. */
export function GET() {
  const [who, ...rest] = faqs;
  const link = (name: string, url: string | null) => (url ? `[${name}](${url})` : name);
  const section = (heading: string, lines: string[]) => [`## ${heading}`, "", ...lines, ""];
  const lines = [
    `# ${personalInfo.name}`,
    "",
    `> ${who.a}`,
    "",
    ...rest.flatMap((f) => section(f.q, [f.a])),
    ...section("Services", [`${seo.service}: ${builds.join(", ")}.`, `Service area: ${seo.areas.map((a) => (a.alternateName ? `${a.alternateName} (${a.name})` : a.name)).join(", ")}, and clients worldwide.`]),
    ...section("Experience", experiences.map((e) => `- ${e.title}, ${e.company} (${e.period})`)),
    ...section("Projects", [...companyProjects, ...personalProjects].map((p) => `- ${link(p.title, p.live)}: ${p.subtitle}`)),
    ...section("Skills", skillCategories.map((c) => `- ${c.title}: ${c.skills.join(", ")}`)),
    ...section("Education", education.map((e) => `- ${e.degree}, ${e.institution} (${e.period})`)),
    ...section("Certificates", certificates.map((c) => `- ${link(c.title, c.verificationLink)}, ${c.issuer} (${c.issueDate})`)),
    ...section("Links", [
      `- [Portfolio](${seo.url})`,
      `- [Journey](${seo.url}/journey)`,
      `- [GitHub](${personalInfo.social.github})`,
      `- [LinkedIn](${personalInfo.social.linkedin})`,
      `- Email: ${personalInfo.email}`,
    ]),
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
