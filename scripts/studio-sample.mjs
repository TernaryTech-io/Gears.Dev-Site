// The sample project the site's Studio pictures show: Field Desk, a field service app. Everything in
// it is made up. It answers the Studio's API calls the way the Studio's own e2e specs do.
import { readFileSync } from "node:fs"
import path from "node:path"

const at = "2026-12-22T14:30:00Z"
const commit = "4f1c9a27be"

// ---------------------------------------------------------------- Data

const customers = [
  "Alder Dental",
  "Bright Bakery",
  "Canal Street Lofts",
  "Dune Hotel",
  "Eastgate School",
  "Fern & Co.",
  "Granite Gym",
  "Harbor Clinic",
]
const technicians = ["Ana Ruiz", "Ben Okafor", "Chloe Park", "Dev Shah"]
const work = [
  "Replace the rooftop unit",
  "Annual boiler service",
  "Leak under the main sink",
  "Rewire the front desk",
  "Fit new thermostats",
  "Walk-in cooler alarm",
  "Inspect fire dampers",
  "Balance the air vents",
]
const statuses = [
  "Scheduled",
  "Scheduled",
  "In progress",
  "Done",
  "Done",
  "Waiting for parts",
  "Scheduled",
  "Done",
]

const jobs = Array.from({ length: 48 }, (_, i) => ({
  Id: `j${i + 1}`,
  Reference: `FD-${1042 + i}`,
  Title: work[(i * 5) % work.length],
  Customer: customers[(i * 3) % customers.length],
  Technician: technicians[[0, 1, 0, 2, 3, 0, 1, 2, 0, 1][i % 10]],
  Status: statuses[(i * 3 + Math.floor(i / 8)) % statuses.length],
  Due: `2026-${String(7 + Math.floor(i / 8)).padStart(2, "0")}-${String(((i * 11) % 27) + 1).padStart(2, "0")}`,
  Estimate: 180 + ((i * 7919) % 2400) + Math.floor(i / 8) * 140,
}))
const jobFields = [
  ["Id", "Key"],
  ["Reference", "Text"],
  ["Title", "Text"],
  ["Customer", "Text"],
  ["Technician", "Text"],
  ["Status", "Text"],
  ["Due", "Date"],
  ["Estimate", "Decimal"],
]

function matches(row, node) {
  if (!node) return true
  if (node.kind === "group")
    return node.logic === "Or"
      ? node.children.some((c) => matches(row, c))
      : node.children.every((c) => matches(row, c))
  const value = String(row[node.field] ?? "").toLowerCase()
  const wanted = String(node.value ?? "").toLowerCase()
  if (node.operator === "Equals") return value === wanted
  if (node.operator === "NotEquals") return value !== wanted
  if (node.operator === "Contains") return value.includes(wanted)
  return true
}

function total(rows, fn, field) {
  if (fn === "Count" || !field) return rows.length
  const sum = rows.reduce((a, r) => a + Number(r[field] ?? 0), 0)
  return fn === "Average" ? sum / (rows.length || 1) : sum
}

/** A page's read: rows a page at a time, or grouped with totals for a chart or a card. */
function pageData(request) {
  const rows = jobs.filter((r) => matches(r, request.filter))
  for (const s of [...(request.sort ?? [])].reverse())
    rows.sort(
      (a, b) =>
        (a[s.field] < b[s.field] ? -1 : a[s.field] > b[s.field] ? 1 : 0) *
        (s.descending ? -1 : 1)
    )
  if (request.groupBy?.length || request.aggregates?.length) {
    const groups = new Map()
    for (const row of rows) {
      const key = JSON.stringify(
        (request.groupBy ?? []).map((g) =>
          g.bucket === "Month" ? `${row[g.field].slice(0, 7)}-01` : row[g.field]
        )
      )
      groups.set(key, [...(groups.get(key) ?? []), row])
    }
    const aggregates = request.aggregates ?? []
    const keys = [...groups.keys()].sort()
    return {
      columns: [
        ...(request.groupBy ?? []).map((g) => ({
          name: g.field,
          type: jobFields.find((f) => f[0] === g.field)?.[1] ?? null,
        })),
        ...aggregates.map((a) => ({
          name: a.name ?? (a.field ? `${a.function} of ${a.field}` : "Count"),
          type: "Decimal",
        })),
      ],
      rows: keys.map((k) => [
        ...JSON.parse(k),
        ...aggregates.map((a) => total(groups.get(k), a.function, a.field)),
      ]),
      total: keys.length,
    }
  }
  return {
    columns: jobFields.map(([name, type]) => ({ name, type })),
    rows: rows
      .slice(request.skip ?? 0, (request.skip ?? 0) + (request.take || 25))
      .map((r) => jobFields.map(([name]) => r[name])),
    total: rows.length,
  }
}

// ---------------------------------------------------------------- Models

let position = 0
const property = (name, type, extra = {}) => ({
  name,
  originalName: name,
  type,
  array: false,
  textFormat: null,
  position: position++,
  nullable: false,
  required: false,
  maxLength: null,
  precision: null,
  scale: null,
  default: null,
  label: null,
  description: null,
  format: null,
  unique: false,
  index: false,
  storedName: null,
  ...extra,
})
const relation = (name, target, extra = {}) => ({
  name,
  originalName: name,
  kind: "HasOne",
  target,
  inverseProperty: null,
  inverseRelation: null,
  storeAsCollection: false,
  position: position++,
  ...extra,
})
const model = (name, description, properties, relations = []) => ({
  name,
  originalName: name,
  description,
  storedName: null,
  properties,
  relations,
})
const text = (max, extra = {}) => ({
  required: true,
  maxLength: max,
  ...extra,
})
const dataset = (name, values) => ({
  name,
  originalName: name,
  description: null,
  valueType: "String",
  multiple: false,
  sort: "None",
  allowNew: false,
  promoteValues: true,
  values: values.map((v) => ({ value: v, display: v, originalValue: v })),
})

const models = [
  model("Customer", "Who a job is for.", [
    property("Name", "String", text(120)),
    property("Email", "String", { nullable: true, maxLength: 200 }),
    property("Address", "String", { nullable: true, maxLength: 300 }),
  ]),
  model(
    "Job",
    "A visit to a customer's site.",
    [
      property("Title", "String", text(120)),
      property("Reference", "String", text(20, { unique: true })),
      property("Due", "Date", { nullable: true }),
      property("Estimate", "Decimal", {
        precision: 18,
        scale: 2,
        format: "Currency",
      }),
    ],
    [relation("Customer", "Customer"), relation("Technician", "Technician")]
  ),
  model("Part", "A part used on a job.", [
    property("Name", "String", text(120)),
    property("Sku", "String", text(40, { unique: true })),
    property("Price", "Decimal", { precision: 18, scale: 2 }),
  ]),
  model("Technician", "Someone who does the work.", [
    property("Name", "String", text(100)),
    property("Phone", "String", { nullable: true, maxLength: 30 }),
  ]),
]

// ---------------------------------------------------------------- A page

let made = 0
const heights = { statCard: 14, barChart: 30, lineChart: 30, advancedTable: 48 }
const component = (type, props, slots) => {
  const id = `${type}${++made}`
  return {
    id,
    type,
    name: id,
    layout: { x: 0, y: 0, w: 12, h: heights[type] ?? 10 },
    props,
    ...(slots ? { slots } : {}),
  }
}
const read = (extra = {}) => ({
  item: "jobs",
  pageSize: 0,
  filters: [],
  sort: null,
  ...extra,
})
const columns = (spans, parts) =>
  component(
    "columns",
    {
      columns: spans.map((span, i) => ({
        id: `c${i + 1}`,
        span,
        tablet: span,
      })),
    },
    Object.fromEntries(parts.map((p, i) => [`c${i + 1}`, [p]]))
  )
const status = (value) => [{ field: "Status", operator: "Equals", value }]
const card = (label, icon, color, detail, filters, sum) =>
  component("statCard", {
    label,
    icon,
    color,
    detail,
    data: read({ filters }),
    total: sum
      ? { aggregate: "Sum", field: "Estimate", trend: null }
      : { aggregate: "Count", field: null, trend: null },
    ...(sum ? { format: "currency" } : {}),
  })
const chart = (x, series) => ({
  x,
  y: null,
  size: null,
  splitBy: null,
  series,
  limit: 12,
  order: "x",
  descending: false,
})

const jobsPage = {
  version: 4,
  name: "Dispatch",
  props: { title: "Dispatch", icon: "layout-dashboard" },
  data: [
    {
      id: "jobs",
      name: "jobs",
      kind: "model",
      source: null,
      model: "Job",
      query: null,
    },
  ],
  components: [
    columns(
      [3, 3, 3, 3],
      [
        card(
          "Scheduled",
          "calendar",
          "primary",
          "On the board",
          status("Scheduled")
        ),
        card(
          "In progress",
          "tool",
          "warning",
          "On site now",
          status("In progress")
        ),
        card("Done", "circle-check", "success", "Since July", status("Done")),
        card("Estimated", "receipt", "primary", "All jobs", [], true),
      ]
    ),
    columns(
      [6, 6],
      [
        component("barChart", {
          data: read(),
          chart: chart({ field: "Technician", bucket: null }, [
            { field: null, aggregate: "Count", label: "Jobs" },
          ]),
        }),
        component("lineChart", {
          data: read(),
          chart: chart({ field: "Due", bucket: "Month" }, [
            { field: "Estimate", aggregate: "Sum", label: "Estimated" },
          ]),
        }),
      ]
    ),
    component("advancedTable", {
      data: read({ pageSize: 10 }),
      searchable: true,
      columns: jobFields
        .filter(([name]) => name !== "Id")
        .map(([field]) => ({ field })),
    }),
  ],
}
const plain = (name, icon) => ({
  version: 4,
  name,
  props: { title: name, icon },
  data: [],
  components: [],
})
const pages = [
  jobsPage,
  plain("Jobs", "clipboard-list"),
  plain("Customers", "users"),
  plain("Parts", "package"),
]

// ---------------------------------------------------------------- A pipeline

// The names, categories and descriptions are Gears' own (Gears.Core/Pipelines/Standard).
const type = (key, name, category, kind, description, outputs) => ({
  key,
  name,
  category,
  kind,
  description,
  gather: "Item",
  changesShape: key === "Map",
  outputs,
  settings: [],
  assembly: null,
  standard: true,
})
const both = ["Success", "Failure"]
const nodeTypes = [
  type(
    "ScheduleTrigger",
    "Schedule",
    "Triggers",
    "Trigger",
    "Starts a run on a schedule.",
    ["Success"]
  ),
  type(
    "ExternalDatabase",
    "External Database",
    "Extract",
    "App",
    "Reads tables and views of another application's database.",
    both
  ),
  type(
    "Map",
    "Map",
    "Transform & Map",
    "Transform",
    "Maps each item to the target shape or model.",
    both
  ),
  type(
    "Gate",
    "Gate",
    "Correction & Validation",
    "HumanReview",
    "Holds items for a person to approve.",
    both
  ),
  type("Import", "Import", "Load", "Core", "Saves the item as a record.", both),
  type(
    "Notify",
    "Notify",
    "Connections",
    "App",
    "Posts a message to a Teams, Slack, Discord or Google Chat channel.",
    both
  ),
]
const node = (id, type, name, x, y) => ({
  id,
  type,
  name,
  stage: null,
  worker: "default",
  settings: {},
  retry: { attempts: 3, delaySeconds: 30, whenQuiet: false },
  position: { x, y },
})
const link = (from, to, output = "Success") => ({ from, output, to })
const pipeline = {
  name: "ImportOldJobs",
  description: "Brings the old system's jobs over, a night at a time.",
  stages: [],
  nodes: [
    node("nightly", "ScheduleTrigger", "Every night", 40, 40),
    node("read", "ExternalDatabase", "Read old jobs", 312, 40),
    node("map", "Map", "Map to Job", 584, 40),
    node("gate", "Gate", "Approve", 856, 40),
    node("import", "Import", "Save the jobs", 1128, 40),
    node("tell", "Notify", "Tell dispatch", 584, 264),
    node("fix", "Notify", "Ask for a fix", 1128, 264),
  ],
  connections: [
    link("nightly", "read"),
    link("read", "map"),
    link("map", "gate"),
    link("gate", "import"),
    link("read", "tell", "Failure"),
    link("gate", "fix", "Failure"),
  ],
  groups: [],
}
const summary = (name, nodes) => ({
  name,
  description: null,
  nodes,
  connections: nodes - 1,
  workers: ["default"],
})

// ---------------------------------------------------------------- The server

const user = {
  id: "u1",
  email: "sam@example.com",
  name: "Sam Rivera",
  isAdmin: true,
  disabled: false,
  mustChangePassword: false,
  hasPassword: true,
  externalLogins: [],
}
const project = {
  id: "p1",
  name: "Field Desk",
  slug: "field-desk",
  description: "Jobs, customers and parts for the field team.",
  rootNamespace: "FieldDesk",
  provider: "PgSql",
  role: "Owner",
  created: at,
}
const environment = (slug, name, description, order, appliedCommit) => ({
  slug,
  name,
  description,
  order,
  configured: true,
  isDefault: order === 0,
  connectionString: null,
  appliedCommit,
  appliedAt: at,
  resultLimit: 2000,
})
const environments = [
  environment("development", "Development", "Where builders work", 0, commit),
  environment("testing", "Testing", "Where changes are tried", 1, "a83d0c51f2"),
  environment("production", "Production", "What people use", 2, "a83d0c51f2"),
]
const releases = [
  { number: 12, commit, what: "Build", by: "Sam Rivera", at },
  { number: 11, commit: "a83d0c51f2", what: "Build", by: "Sam Rivera", at },
]
const builtState = {
  builtCommit: commit,
  saves: 0,
  since: null,
  changes: [],
  needsConfirmation: false,
  needed: false,
}
const appBuilder = {
  commit,
  hasApplication: true,
  theme: { accent: "blue", base: "zinc", density: "comfortable" },
  navigation: { menu: [], hidden: [], access: {} },
  logo: false,
  frameDomains: null,
  makeForms: true,
  scripts: true,
  scriptSeconds: 5,
}

/** Answers one of the Studio's API calls: its body, or undefined for a call the sample doesn't know. */
export function createServer(studio) {
  const catalog = JSON.parse(
    readFileSync(path.join(studio, "src/kitchen-sink/catalog.json"), "utf8")
  )
  const field = (name, type) => ({
    name,
    type,
    nullable: name !== "Id",
    operators: ["Equals", "NotEquals", "Contains"],
  })
  const schema = {
    sources: [
      {
        name: null,
        label: "Project Database",
        kind: "Database",
        writable: true,
        models: [
          { name: "Job", fields: jobFields.map(([n, t]) => field(n, t)) },
        ],
      },
    ],
    queries: [],
  }
  const p = "/api/projects/p1"
  const app = (kind) => ({
    kind,
    status: "Running",
    commit,
    started: at,
    message: null,
    wanted: true,
    address: `/apps/${kind}/field-desk/`,
    stub: "field-desk",
  })
  const fixed = {
    "/api/setup": { complete: true, mode: "Dev" },
    "/api/auth/me": user,
    "/api/apps": { studio: true, apps: [] },
    "/api/license": {
      state: "Valid",
      readOnly: false,
      growthBlocked: false,
      edition: "Community",
      organization: "Example",
      limits: null,
      usage: {
        projects: 1,
        builderSeats: 1,
        editorSeats: 0,
        viewers: 0,
        seats: 1,
      },
      offline: false,
    },
    "/api/ai/status": { available: true, reason: null, model: null },
    "/api/page-builder/components": catalog,
    "/api/converters/options": {
      cultures: [],
      numberStyles: [],
      dateStyles: [],
    },
    "/api/projects": [project],
    [p]: project,
    [`${p}/environments`]: environments,
    [`${p}/page-builder/data`]: schema,
    [`${p}/pages`]: { commit, pages, issues: [] },
    [`${p}/modules`]: { commit, modules: [], issues: [] },
    [`${p}/footer`]: { commit, footer: null, issues: [] },
    [`${p}/app-builder`]: appBuilder,
    [`${p}/build`]: builtState,
    [`${p}/converters`]: { commit, converters: [], uses: [] },
    [`${p}/file-categories`]: {
      commit,
      categories: [],
      reserved: [],
      unplaced: [],
    },
    [`${p}/api-builder`]: { commit, documentation: false, endpoints: [] },
    [`${p}/nodes`]: {
      commit,
      described: true,
      since: null,
      builtAt: null,
      nodeTypes,
      pipelines: [],
      unreadable: [],
      packages: [],
    },
    [`${p}/pipelines`]: {
      commit,
      pipelines: [summary("ImportOldJobs", 7), summary("IndexSitePhotos", 4)],
      unreadable: [],
    },
    [`${p}/pipelines/ImportOldJobs`]: { commit, pipeline, issues: [] },
    [`${p}/model`]: {
      document: {
        interface: "IFieldDesk",
        baseCommit: commit,
        dataSources: [],
        models,
        datasets: [
          dataset("Job Status", [
            "Scheduled",
            "In progress",
            "Waiting for parts",
            "Done",
          ]),
        ],
      },
      provider: "PgSql",
      navigations: true,
      references: true,
      migrations: true,
      canEdit: true,
      build: builtState,
    },
    [`${p}/commits`]: [
      {
        commit,
        author: "Sam Rivera",
        date: "2026-12-22T09:30:00-05:00",
        subject: "Save model: Job.Estimate added",
      },
      {
        commit: "a83d0c51f2",
        author: "Dev Shah",
        date: "2026-12-21T16:05:00-05:00",
        subject: "Round estimates to the dollar",
      },
    ],
  }

  return (method, pathname, body) => {
    if (pathname in fixed && method === "GET") return fixed[pathname]
    const env = pathname.match(
      /^\/api\/projects\/p1\/environments\/([\w-]+)\/(.+)$/
    )
    if (env) {
      const [, kind, rest] = env
      if (rest === "page-data") return pageData(body ?? {})
      if (rest === "page-data/choices") return { choices: [], more: false }
      if (rest === "page-data/schema") return schema
      if (rest === "app") return app(kind)
      if (rest === "releases") return releases
      if (rest === "storages") return { commit, storages: [], kinds: [] }
      if (rest === "worker")
        return {
          ...app(kind),
          hasWorker: true,
          environmentCommit: commit,
          pipelines: [],
          unreadable: [],
          workers: [],
          instances: [],
          saved: true,
        }
      if (rest === "runtime")
        return {
          environment: kind,
          commit,
          role: "Owner",
          app: app(kind),
          builder: appBuilder,
          models: [],
          pages,
          modules: [],
          footer: null,
          resultLimit: 2000,
          groups: [],
          files: null,
          project: project.name,
          environments: environments.map(({ slug, name }) => ({ slug, name })),
          audience: null,
        }
    }
    if (pathname.includes("/automation-groups/")) return { groups: [] }
    if (pathname.endsWith("/check")) return []
    return undefined
  }
}
