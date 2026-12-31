import "server-only"
import { EXPERIENCES } from "@/common/constant/careers"
import { CREDENTIALS } from "@/common/constant/credentials"
import { PROJECTS } from "@/data/projects"
import { siteConfig } from "@/lib/seo"

/**
 * Everything the cmd+k assistant is allowed to know, rendered as compact
 * markdown. Built from the same public data the pages render, so an answer can
 * never be more current (or more private) than the site itself.
 */

const formatMonth = (value: string | null) => {
  if (!value) return "present"
  const [year, month] = value.split("-").map(Number)
  return new Date(Date.UTC(year, month - 1)).toLocaleString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}

const line = (label: string, value?: string) =>
  value ? `- ${label}: ${value}` : null

const list = (label: string, values?: string[]) =>
  values?.length ? `- ${label}: ${values.join("; ")}` : null

const projectSection = (project: Project) =>
  [
    `### ${project.title}`,
    project.description,
    line("Page", `${siteConfig.url}/projects/${project.slug}`),
    line("Live", project.link_demo),
    line("Source", project.link_github),
    line("Role", project.role),
    line("Period", project.period),
    list("Stack", project.stacks),
    line("Problem", project.problem),
    line("What was built", project.built),
    line("Constraints", project.constraints),
    line("Outcome", project.outcome),
    list("Proof points", project.metrics),
    list("Highlights", project.highlights),
  ]
    .filter(Boolean)
    .join("\n")

const experienceSection = () =>
  EXPERIENCES.flatMap(({ company, link, positions }) =>
    positions.map((role) =>
      [
        `### ${role.position} — ${company}`,
        `- ${formatMonth(role.start_date)} – ${formatMonth(role.end_date)} · ${role.type} · ${role.location_type}`,
        line("Company site", link ?? undefined),
        list("Stack", role.stacks),
        ...role.highlights.map((highlight) => `- ${highlight}`),
      ]
        .filter(Boolean)
        .join("\n")
    )
  ).join("\n\n")

const credentialSection = () =>
  CREDENTIALS.map(
    (credential) =>
      `- ${credential.title} (${credential.issuer}, ${credential.year}): ${credential.description}`
  ).join("\n")

const buildPortfolioContext = () => {
  const projects = PROJECTS.filter((project) => project.is_visible)

  return `## About
- Name: ${siteConfig.name} (online alias: pray3m)
- Role: ${siteConfig.jobTitle} at ${siteConfig.employer.name} (${siteConfig.employer.url})
- Based in ${siteConfig.location.city}, Nepal (timezone Asia/Kathmandu, UTC+05:45); works remotely
- Education: Bachelor in Computer Applications (BCA), Nepathya College (Tribhuvan University), 2021–2025
- Availability: open to freelance projects and full-time roles; usually replies to email within 24 hours

## Contact
- Email: ${siteConfig.email}
- WhatsApp: ${siteConfig.whatsapp.url}
- Contact page: ${siteConfig.url}/contact
- GitHub: ${siteConfig.socials.github}
- LinkedIn: ${siteConfig.socials.linkedin}
- X/Twitter: ${siteConfig.socials.twitter}

## Experience
${experienceSection()}

## Projects
${projects.map(projectSection).join("\n\n")}

## Credentials
${credentialSection()}`
}

/** Static content only, so build the string once per server instance. */
export const PORTFOLIO_CONTEXT = buildPortfolioContext()
