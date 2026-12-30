"use client"

import * as React from "react"
import { IconFileCode, IconTable } from "@tabler/icons-react"

import { CSharpLine } from "@/components/home/csharp-line"
import {
  closing,
  jobProperties,
  mostLines,
  opening,
} from "@/components/home/job-model"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

/** A model on the left, its generated C# on the right: a switch changes the lines it owns. */
export function ModelDemo() {
  const [on, setOn] = React.useState(() =>
    Object.fromEntries(jobProperties.map((p) => [p.name, p.initial]))
  )
  const [touched, setTouched] = React.useState<string | null>(null)

  const lines = [
    ...opening.map((text) => ({ text, owner: "" })),
    ...jobProperties.flatMap((p) =>
      (on[p.name] ? p.on : p.off).map((text) => ({ text, owner: p.name }))
    ),
    ...closing.map((text) => ({ text, owner: "" })),
  ]

  return (
    <div className="grid overflow-hidden rounded-3xl border bg-card lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
      <div className="flex flex-col border-b lg:border-r lg:border-b-0">
        <div className="flex h-12 shrink-0 items-center gap-2 border-b px-5 text-sm font-medium">
          <IconTable className="size-4 text-muted-foreground" />
          Job
          <span className="ml-auto font-normal text-muted-foreground">
            In the Studio
          </span>
        </div>
        <ul className="grid flex-1 auto-rows-fr">
          {jobProperties.map((p) => (
            <li
              key={p.name}
              className={cn(
                "flex items-center gap-4 border-b px-5 py-4 last:border-b-0",
                touched === p.name && "bg-muted/60"
              )}
            >
              <div className="min-w-0">
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-muted-foreground">{p.kind}</div>
              </div>
              <label className="ml-auto flex items-center gap-3 text-sm">
                {p.setting}
                <Switch
                  checked={on[p.name]}
                  aria-label={`${p.name}: ${p.setting}`}
                  onCheckedChange={(checked) => {
                    setOn((now) => ({ ...now, [p.name]: checked }))
                    setTouched(p.name)
                  }}
                />
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0 bg-muted/40">
        <div className="flex h-12 items-center gap-2 border-b px-5 text-sm font-medium">
          <IconFileCode className="size-4 text-muted-foreground" />
          <span className="font-mono text-[13px]">Job.g.cs</span>
          <span className="ml-auto font-normal text-muted-foreground">
            In the repository
          </span>
        </div>
        <pre
          tabIndex={0}
          aria-label="The generated C#"
          className="overflow-x-auto py-4 font-mono text-[12.5px] leading-[1.6] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset"
          style={{ minHeight: `calc(${mostLines} * 1.6 * 12.5px + 2rem)` }}
        >
          <code className="block w-max min-w-full">
            {lines.map((line, i) => (
              <span
                key={i}
                className={cn(
                  "block border-l-2 border-transparent px-5",
                  line.owner &&
                    line.owner === touched &&
                    line.text &&
                    "border-primary bg-primary/8 dark:bg-primary/25"
                )}
              >
                {line.text ? <CSharpLine text={line.text} /> : "\u00a0"}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}
