import type { Metadata } from "next"
import Link from "next/link"
import { IconArrowRight, IconBrandGithub } from "@tabler/icons-react"

import { ModelDemo } from "@/components/home/model-demo"
import { StudioTour } from "@/components/home/studio-tour"
import { Terminal } from "@/components/terminal"
import { Button } from "@/components/ui/button"
import { changelog } from "@/content/changelog"
import { formatDate } from "@/lib/dates"
import { site } from "@/lib/site"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const connections = [
  {
    name: "Project databases",
    what: "Where a project keeps its own records.",
    items: ["PostgreSQL", "SQL Server", "MySQL", "SQLite", "MongoDB", "LiteDB"],
  },
  {
    name: "Data you already have",
    what: "Read into models, beside the project's own. All of the above, and:",
    items: ["Snowflake", "DuckDB", "Azure Cosmos DB", "CSV", "Excel"],
  },
  {
    name: "File storage",
    what: "Every file in one catalog, wherever it's kept.",
    items: ["The project database", "S3-compatible", "SMB", "SFTP", "WebDAV"],
  },
  {
    name: "File services",
    what: "Built, with their packages still to be published.",
    items: ["Google Drive", "OneDrive", "SharePoint", "Box", "Dropbox"],
  },
  {
    name: "Search engines",
    what: "Optional. Without one, the database answers searches.",
    items: ["OpenSearch", "Elasticsearch"],
  },
  {
    name: "Sign-in",
    what: "Any OpenID Connect provider. SAML and SCIM come with the Department and Enterprise editions.",
    items: [
      "Google",
      "Microsoft Entra ID",
      "GitHub",
      "OpenID Connect",
      "SAML 2.0",
      "SCIM 2.0",
    ],
  },
]

const promotion = [
  {
    name: "Development",
    text: "Saves from the Studio and pushes from the command line land here. Its database is migrated with each build.",
  },
  {
    name: "Testing",
    text: "Promoting starts with a preview: Gears builds the commit and shows you the migration's SQL. Nothing has changed yet.",
  },
  {
    name: "Production",
    text: "The same preview, then the same commit you tested. Each environment keeps its own database and secrets.",
  },
]

export default function HomePage() {
  return (
    <>
      <section className="container-page pt-16 pb-20 sm:pt-24 sm:pb-28">
        <h1 className="max-w-4xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
          <span className="block">Build the app visually.</span>{" "}
          <span className="block">Keep the C#.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground sm:text-xl">
          Gears is a self-hosted builder for data-driven apps. You design
          models, pages and automations in the Studio. Gears writes the code and
          commits it to a git repository on your server.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <Link href="/#run">
              Run it yourself
              <IconArrowRight data-icon="inline-end" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={site.github}>
              <IconBrandGithub data-icon="inline-start" />
              View on GitHub
            </a>
          </Button>
        </div>
        <div className="mt-14 sm:mt-20">
          <ModelDemo />
          <p className="mt-4 text-sm text-muted-foreground">
            Flip a switch and watch the class change. This is what Gears&apos;
            generator writes, minus the file header and class comment.
          </p>
        </div>
      </section>

      <Section
        id="studio"
        title="One Studio, from the first table to the finished app"
        lead="These are screens of the Studio on a sample project, a field service app called Field Desk."
      >
        <StudioTour />
      </Section>

      <Section
        id="code"
        title="Go around the Studio whenever you like"
        lead="Clone a project, change it in your own editor and push it back. Gears reads your edits into the model, so the Studio shows them too."
      >
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Terminal
            label="Working on a project from the command line"
            lines={[
              { command: "dotnet tool install -g Gears.Cli" },
              { command: "gears login --server https://gears.example.com" },
              { command: "gears clone field-desk" },
              {
                note: "Edit the models, or add behavior in your own files",
                command: "gears build",
              },
              { command: "gears push" },
            ]}
          />
          <dl className="grid content-start gap-7">
            <Fact term="Your code has its own files">
              Generated classes are partial. Methods and rules go in a file
              Gears never writes to.
            </Fact>
            <Fact term="A push is checked first">
              A change that would lose data needs your confirmation. If the
              build fails, the push is rolled back.
            </Fact>
            <Fact term="Add steps of your own">
              Write pipeline steps and connectors in C#. They show up in the
              Studio beside the built-in ones.
            </Fact>
          </dl>
        </div>
      </Section>

      <Section
        id="environments"
        title="See the SQL before it runs"
        lead="A project moves through its environments one commit at a time."
      >
        <ol className="grid overflow-hidden rounded-3xl border md:grid-cols-3">
          {promotion.map((step) => (
            <li
              key={step.name}
              className="border-b p-6 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0"
            >
              <h3 className="text-lg font-semibold">{step.name}</h3>
              <p className="mt-2 text-pretty text-muted-foreground">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="connections"
        title="Works with the systems you have"
        lead="Start on SQLite with nothing to set up, or point Gears at what you already run."
      >
        <dl className="border-t">
          {connections.map((group) => (
            <div
              key={group.name}
              className="grid gap-3 border-b py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10"
            >
              <dt>
                <span className="font-semibold">{group.name}</span>
                <span className="mt-1 block text-sm text-pretty text-muted-foreground">
                  {group.what}
                </span>
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        id="run"
        title="Run it on your own server"
        lead="Gears runs in Docker, with a database beside it. Your data, files and code live on your server."
      >
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Terminal
            label="Starting Gears with Docker"
            lines={[
              {
                note: "In the Gears repository. Then set GEARS_DB_PASSWORD in .env",
                command: "cp .env.example .env",
              },
              { command: "docker compose up -d" },
              {
                note: "The first start prints your setup link",
                command: "docker compose logs server",
              },
            ]}
          />
          <div>
            <h3 className="text-lg font-semibold">Gears is still early</h3>
            <p className="mt-2 text-pretty text-muted-foreground">
              We&apos;re working toward a Community alpha. Things will change
              between versions, so try it on something you can afford to
              rebuild. The{" "}
              <Link href="/roadmap" className="link">
                roadmap
              </Link>{" "}
              says what&apos;s next.
            </p>
            <h3 className="mt-8 text-lg font-semibold">Lately</h3>
            <ul className="mt-3 grid gap-3">
              {changelog.slice(0, 3).map((entry) => (
                <li key={entry.title}>
                  <Link
                    href={`/changelog#${entry.date}`}
                    className="group grid gap-0.5"
                  >
                    <span className="font-medium group-hover:underline group-hover:underline-offset-4">
                      {entry.title}
                    </span>
                    <time
                      dateTime={entry.date}
                      className="text-sm text-muted-foreground"
                    >
                      {formatDate(entry.date)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  )
}

function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string
  title: string
  lead: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="border-t">
      <div className="container-page py-20 sm:py-28">
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 mb-10 max-w-2xl text-lg text-pretty text-muted-foreground sm:mb-12">
          {lead}
        </p>
        {children}
      </div>
    </section>
  )
}

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-lg font-semibold">{term}</dt>
      <dd className="mt-1.5 text-pretty text-muted-foreground">{children}</dd>
    </div>
  )
}
