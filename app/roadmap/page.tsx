import type { Metadata } from "next"
import Link from "next/link"

import { PageHeader } from "@/components/page-header"
import { ideas, planned, type RoadmapItem } from "@/content/roadmap"

export const metadata: Metadata = {
  title: "Roadmap",
  description: "What's planned for Gears, and what's still an idea.",
  alternates: { canonical: "/roadmap" },
}

export default function RoadmapPage() {
  return (
    <>
      <PageHeader title="Roadmap">
        What we&apos;ve agreed to build, and what we&apos;re only thinking
        about. There are no dates here, and the order can change. What&apos;s
        done is in the{" "}
        <Link href="/changelog" className="link">
          changelog
        </Link>
        .
      </PageHeader>
      <div className="container-page pb-24">
        <h2 className="text-2xl font-semibold tracking-tight">Planned</h2>
        <div className="mt-6">
          {planned.map((group) => (
            <section
              key={group.area}
              className="grid gap-6 border-t py-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10"
            >
              <h3 className="font-semibold text-balance">{group.area}</h3>
              <Items items={group.items} />
            </section>
          ))}
        </div>
        <section className="mt-6 rounded-3xl border bg-muted/40 p-6 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">Ideas</h2>
          <p className="mt-2 mb-8 text-muted-foreground">
            Not designed yet. Some won&apos;t happen.
          </p>
          <Items items={ideas} />
        </section>
      </div>
    </>
  )
}

function Items({ items }: { items: RoadmapItem[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.title}>
          <dt className="font-medium">{item.title}</dt>
          <dd className="mt-1 text-pretty text-muted-foreground">
            {item.summary}
          </dd>
        </div>
      ))}
    </dl>
  )
}
