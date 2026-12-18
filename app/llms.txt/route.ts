import {
  brands,
  caseStudies,
  education,
  profile,
  roles,
  services,
  sideProjects,
  toolkit,
} from "@/app/data/profile";
import { siteUrl, yearsOfExperience } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.role} with ${yearsOfExperience()}+ years of React, Next.js and TypeScript in production. ${profile.availability}.`,
    "",
    profile.intro,
    "",
    `Brands shipped for: ${brands.names.join(", ")}.`,
    "",
    "## Contact",
    `- Website: ${siteUrl}`,
    `- Email: ${profile.email}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    `- Location: ${profile.location}. ${profile.timezone}`,
    `- Contact form: ${siteUrl}/#contact`,
    "",
    "## Services",
    ...services.map((s) => `- ${s.title}: ${s.description}`),
    "",
    "## Selected work",
    ...caseStudies.flatMap((c) => [
      `### ${c.title}`,
      `${c.client}. Role: ${c.role}.`,
      c.summary,
      ...(c.outcomes.length ? [`Outcomes: ${c.outcomes.map((o) => `${o.value} ${o.label}`).join("; ")}.`] : []),
      `Stack: ${c.stack.join(", ")}.`,
      "",
    ]),
    "## Experience",
    ...roles.flatMap((r) => [
      `### ${r.position}, ${r.company} (${r.period}, ${r.location})`,
      r.summary,
      ...r.highlights.map((h) => `- ${h}`),
      "",
    ]),
    "## Toolkit",
    ...toolkit.map((g) => `- ${g.label}: ${g.items.join(", ")}`),
    "",
    "## Side projects",
    ...sideProjects.map((p) => `- [${p.name}](${p.url}): ${p.description}`),
    "",
    "## Education",
    `- ${education.degree}, ${education.institution}, ${education.period}`,
    ...education.certifications.map((c) => `- ${c}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
