import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";
import projects from "@/data/projects";

export function GET() {
  const projectLines = projects.map((project) => {
    const destination = project.live ? ` — ${project.live}` : "";
    return `- ${project.title} (${project.category})${destination}`;
  });
  const experienceLines = EXPERIENCE.flatMap((item) => [
    `### ${item.title} — ${item.company}`,
    item.periods.map((period) => `${period.start}–${period.end}`).join(", "),
    ...item.description.map((description) => `- ${description}`),
    "",
  ]);
  const body = [
    `# ${config.author}`, "",
    `> ${config.tagline}`, "",
    `Site: ${config.site}`, "",
    "## Projets", "", ...projectLines, "",
    "## Expérience", "", ...experienceLines,
    "## Contact", "",
    `- Email: ${config.email}`,
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`, "",
  ].join("\n");
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
