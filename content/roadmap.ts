/**
 * The public roadmap, from Gears-Roadmap.md in the Gears repository: what's agreed, and what's only
 * an idea. Bugs, open business decisions and work waiting on others stay out.
 */
export interface RoadmapItem {
  title: string
  summary: string
}

export const planned: { area: string; items: RoadmapItem[] }[] = [
  {
    area: "Getting to a Community alpha",
    items: [
      {
        title: "Install guide",
        summary: "One page from an empty server to a running Studio.",
      },
      {
        title: "Backup and restore",
        summary: "The Gears database and every project's repository, together.",
      },
      {
        title: "Upgrades",
        summary: "A clear path for generated projects between Gears versions.",
      },
    ],
  },
  {
    area: "Apps",
    items: [
      {
        title: "Apps at their own address",
        summary:
          "Run an app outside the Studio, deployed separately, and install it on a phone or desktop.",
      },
      {
        title: "Public pages",
        summary: "Pages anyone can open without signing in.",
      },
      {
        title: "Many-to-many data on pages",
        summary: "Show and link related records through a join table.",
      },
    ],
  },
  {
    area: "Data and files",
    items: [
      {
        title: "Records management",
        summary:
          "Retention schedules per file type, legal holds, and a review before anything is disposed of.",
      },
      {
        title: "Owned types and enums",
        summary:
          "Edit them in the Model Builder. Today they're kept from code.",
      },
      {
        title: "Number limits",
        summary: "Minimum and maximum values, enforced in forms.",
      },
      {
        title: "Recycle bin",
        summary: "One place to find, restore or purge what was deleted.",
      },
    ],
  },
  {
    area: "Working with other tools",
    items: [
      {
        title: "Your own git host",
        summary:
          "Connect a project to a repository on GitHub, GitLab or Gitea.",
      },
      {
        title: "Outgoing web hooks",
        summary:
          "Call a URL when records change, with signed requests, retries and a delivery log.",
      },
      {
        title: "Environment changes",
        summary: "Rename, reorder and delete environments.",
      },
    ],
  },
]

export const ideas: RoadmapItem[] = [
  {
    title: "Search inside files",
    summary: "Find a PDF or Office file by what it says.",
  },
  {
    title: "APIs as data sources",
    summary: "Rows from Google Sheets or a CRM in queries and pages.",
  },
  {
    title: "Workflow steps that wait",
    summary: "For a person, or for days.",
  },
  {
    title: "Custom components",
    summary: "Your own HTML, CSS and script on a page, in a sandbox.",
  },
  {
    title: "Tools for outside AI agents",
    summary: "The Studio's AI tools over MCP.",
  },
  {
    title: "A marketplace",
    summary: "Share workflows, pipelines and nodes between projects.",
  },
  { title: "Passkeys", summary: "Beside passwords and authenticator codes." },
  {
    title: "Finer API keys",
    summary: "Narrower scopes for each key, and rate limits.",
  },
]
