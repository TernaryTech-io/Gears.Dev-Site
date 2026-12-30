import type { Metadata } from "next"
import Link from "next/link"

import { InlineCode } from "@/components/inline-code"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { changelog } from "@/content/changelog"
import { formatDate } from "@/lib/dates"

export const metadata: Metadata = {
  title: "Changelog",
  description: "What's new in Gears, newest first.",
  alternates: { canonical: "/changelog" },
}

export default function ChangelogPage() {
  return (
    <>
      <PageHeader title="Changelog">
        What&apos;s been built, newest first. What comes next is on the{" "}
        <Link href="/roadmap" className="link">
          roadmap
        </Link>
        .
      </PageHeader>
      <ol className="container-page pb-24">
        {changelog.map((entry) => (
          <li
            key={entry.date}
            id={entry.date}
            className="grid gap-3 border-t py-10 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10"
          >
            <div className="flex items-center gap-3 md:flex-col md:items-start">
              <time
                dateTime={entry.date}
                className="text-sm text-muted-foreground"
              >
                {formatDate(entry.date)}
              </time>
              <Badge variant="secondary">{entry.area}</Badge>
            </div>
            <div className="max-w-2xl">
              <h2 className="text-xl font-semibold tracking-tight">
                {entry.title}
              </h2>
              <p className="mt-2 text-pretty text-muted-foreground">
                <InlineCode text={entry.summary} />
              </p>
              {entry.points && (
                <ul className="mt-4 grid list-disc gap-2 pl-5 marker:text-muted-foreground">
                  {entry.points.map((point) => (
                    <li key={point} className="text-pretty">
                      <InlineCode text={point} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}
