import {
  IconAppWindow,
  IconBinaryTree,
  IconDeviceDesktop,
  IconRoute,
} from "@tabler/icons-react"

import { StudioShot } from "@/components/studio-shot"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const stops = [
  {
    id: "model",
    phone: "top-0 -left-[85%]",
    label: "Model the data",
    icon: IconBinaryTree,
    alt: "The Model Builder with a Job model open: its properties in a list, and the settings of Estimate, a decimal number, beside them.",
    text: "Add properties and relations, or start from a CSV or Excel file. Gears shows how risky a change is before you save it, and renames keep their data.",
  },
  {
    id: "page-builder",
    phone: "-top-[8%] -left-[51%]",
    label: "Lay out pages",
    icon: IconAppWindow,
    alt: "The Page Builder: components to drag in on the left, a Dispatch page on the canvas, and the page's settings on the right.",
    text: "Place tables, forms, charts and containers on a canvas that draws them with the app's own components. Check it at desktop, tablet and phone widths.",
  },
  {
    id: "pipeline",
    label: "Automate the work",
    icon: IconRoute,
    phone: "-top-[48%] -left-[101%]",
    alt: "A pipeline on the canvas: every night, read old jobs, map them, hold them for approval and save them, with a message when a step fails.",
    text: "Use workflows for one record or request, and pipelines for thousands. Hold items for a person to approve, rerun a step, or roll a run back.",
  },
  {
    id: "app",
    phone: "-top-[4%] -left-[33%]",
    label: "Open the app",
    icon: IconDeviceDesktop,
    alt: "The finished app: a Dispatch page with job counts, two charts and a table of jobs.",
    text: "People get an app with its own menu, theme and sign-in. Roles and groups decide what each of them can see and change.",
  },
]

export function StudioTour() {
  return (
    <Tabs defaultValue="model" className="gap-6">
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <TabsList className="group-data-horizontal/tabs:h-11">
          {stops.map((s) => (
            <TabsTrigger key={s.id} value={s.id} className="rounded-4xl px-4">
              <s.icon />
              {s.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {stops.map((s) => (
        <TabsContent key={s.id} value={s.id} className="flex flex-col gap-6">
          <p className="max-w-2xl text-base text-pretty text-muted-foreground">
            {s.text}
          </p>
          <StudioShot name={s.id} alt={s.alt} phone={s.phone} />
        </TabsContent>
      ))}
    </Tabs>
  )
}
