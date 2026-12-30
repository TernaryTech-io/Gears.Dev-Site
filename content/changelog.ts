/**
 * The public changelog: what someone using Gears would notice, from CHANGELOG.md in the Gears
 * repository. Newest first. Internal steps, plan names and fixes to unreleased work stay out.
 */
export interface ChangelogEntry {
  /** ISO date it landed. */
  date: string
  area: string
  title: string
  summary: string
  points?: string[]
}

export const changelog: ChangelogEntry[] = [
  {
    date: "2026-12-24",
    area: "Search",
    title: "Elasticsearch, and better answers from search engines",
    summary:
      "Connect Elasticsearch 9 or an Elastic Cloud deployment, beside OpenSearch.",
    points: [
      "Typos are forgiven, matched words are highlighted, and results can be narrowed by facets.",
      "Moving an environment from one engine to the other keeps search working: the database answers until the new indexes are ready.",
    ],
  },
  {
    date: "2026-12-23",
    area: "Search",
    title: "Search across records and files",
    summary:
      "Every project can search its records and files with no setup. Connect OpenSearch when you want ranked results.",
    points: [
      "A Search component for pages, with its own results or driving a table.",
      "Searching is its own permission, set per model beside create, read, update and delete.",
    ],
  },
  {
    date: "2026-12-20",
    area: "Studio",
    title: "A new Studio, on Gears UI 1.0",
    summary:
      "The Studio and the apps it builds moved to Gears UI 1.0, rebuilt on shadcn-vue and Tailwind CSS.",
    points: [
      "A sidebar that folds to icons, and one switcher for the project and its environment.",
      "App themes take shadcn's accents, base colors and fonts, or a color of your own.",
    ],
  },
  {
    date: "2026-12-19",
    area: "Security",
    title: "Groups, provisioning and a second factor",
    summary:
      "Manage people in groups across the server, and give someone an app without adding them to the project.",
    points: [
      "Identity providers can create and disable people over SCIM 2.0 (Department and Enterprise).",
      "Anyone with a password can add an authenticator app.",
      "`gears login` signs in through the browser, or with a code on a machine without one.",
    ],
  },
  {
    date: "2026-12-18",
    area: "Security",
    title: "Sign in with your identity provider",
    summary:
      "OpenID Connect in every edition, with presets for Google, Microsoft Entra ID and GitHub. SAML 2.0 in Department and Enterprise.",
    points: [
      "A provider's groups can give people roles on projects.",
      "Sign-out works in both directions.",
    ],
  },
  {
    date: "2026-12-16",
    area: "Connectors",
    title: "OneDrive, SharePoint, Box and Dropbox",
    summary:
      "File services join Google Drive as connected storage, each with change tracking and folder pickers.",
  },
  {
    date: "2026-12-15",
    area: "Connectors",
    title: "SMB, SFTP and WebDAV, and connectors you install",
    summary:
      "File servers work out of the box. Admins can install more connectors from a package feed, and developers can write their own.",
  },
  {
    date: "2026-12-03",
    area: "Hosting",
    title: "Gears in Docker",
    summary: "The first container image for Gears.",
  },
  {
    date: "2026-11-28",
    area: "Files",
    title: "File viewer and share links",
    summary:
      "Open a file where it is, and share it with a link that can expire, for anyone or only people who sign in.",
  },
  {
    date: "2026-11-27",
    area: "AI",
    title: "Ask AI in the Studio",
    summary:
      "Describe what you want to build. The AI proposes a plan you can change, then builds the project's models and pages.",
    points: [
      "It uses the AI provider you set up for your server.",
      "Each turn lands as one commit, so it can be reviewed like any other change.",
    ],
  },
  {
    date: "2026-11-26",
    area: "Files",
    title: "One catalog for files, wherever they live",
    summary:
      "Files in the database, on S3 and in other storage share one catalog, with file types, metadata, tags and links to records.",
  },
  {
    date: "2026-11-22",
    area: "Data",
    title: "Joins in the Query Builder",
    summary:
      "Join models along their relationships, or by matching fields, on SQL databases, MongoDB and LiteDB.",
  },
  {
    date: "2026-11-21",
    area: "Automation",
    title: "Pipelines you can review, rerun and roll back",
    summary:
      "Hold items for a person to approve, rerun from any step, and undo what a run wrote.",
  },
  {
    date: "2026-11-19",
    area: "Automation",
    title: "Workflows",
    summary:
      "Run a few steps when a record changes, a file arrives or a web hook is called.",
  },
  {
    date: "2026-11-14",
    area: "Data",
    title: "Use a database you already have",
    summary:
      "Read another database's tables into models, then show and edit them in your app.",
  },
  {
    date: "2026-11-11",
    area: "Apps",
    title: "The Page Builder, and API keys",
    summary:
      "Lay out pages from components with data, events and forms. Give other systems a key to the project's API.",
  },
  {
    date: "2026-10-31",
    area: "Hosting",
    title: "Environments",
    summary:
      "Promote a project from Development to Testing to Production, with a preview build and the migration's SQL before anything changes.",
  },
  {
    date: "2026-10-28",
    area: "Studio",
    title: "The first Studio",
    summary:
      "The model designer, C# generated into a git repository for each project, and the `gears` command line.",
  },
]
