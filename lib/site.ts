/** What the whole site shares: its address, and where its links go. */
export const site = {
  name: "Gears",
  url: "https://gears.dev",
  title: "Gears: build apps visually, keep the C#",
  description:
    "Gears is a self-hosted builder for data-driven apps. Design models, pages and automations in the Studio, and get real C# in a git repository on your own server.",
  company: "Ternary Technology, LLC",
  github: "https://github.com/TernaryTech-io",
} as const

export const nav = [
  { label: "The Studio", href: "/#studio" },
  { label: "Code", href: "/#code" },
  { label: "Connections", href: "/#connections" },
  { label: "Changelog", href: "/changelog" },
  { label: "Roadmap", href: "/roadmap" },
] as const
