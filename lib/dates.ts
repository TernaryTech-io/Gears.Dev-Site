const day = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
})

/** An ISO date (2026-12-24) as people read it: December 24, 2026. */
export const formatDate = (iso: string) => day.format(new Date(iso))
