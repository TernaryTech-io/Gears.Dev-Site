import Image from "next/image"
import Link from "next/link"

import { nav, site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container-page flex flex-col gap-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center">
        <div className="flex items-center gap-2.5">
          <Image src="/gears-logo.png" alt="" width={20} height={20} />
          <span>
            © {new Date().getFullYear()} {site.company}
          </span>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-6 gap-y-2 md:ml-auto"
        >
          {[...nav, { label: "GitHub", href: site.github }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
