"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { IconBrandGithub, IconMenu2 } from "@tabler/icons-react"

import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { nav, site } from "@/lib/site"

export function SiteHeader() {
  const [open, setOpen] = React.useState(false)
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="container-page flex h-16 items-center gap-2">
        <Link href="/" className="mr-6 flex items-center gap-2.5 rounded-lg">
          <Image src="/gears-logo.png" alt="" width={28} height={28} />
          <span className="text-lg font-semibold tracking-tight">Gears</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center md:flex">
          {nav.map((item) => (
            <Button key={item.href} variant="ghost" size="sm" asChild>
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          <Button variant="outline" className="hidden sm:inline-flex" asChild>
            <a href={site.github}>
              <IconBrandGithub data-icon="inline-start" />
              GitHub
            </a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open the menu"
              >
                <IconMenu2 />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Gears</SheetTitle>
                <SheetDescription className="sr-only">
                  The site&apos;s pages
                </SheetDescription>
              </SheetHeader>
              <nav aria-label="Main" className="flex flex-col gap-1 px-4">
                {[...nav, { label: "GitHub", href: site.github }].map(
                  (item) => (
                    <Button
                      key={item.href}
                      variant="ghost"
                      size="lg"
                      className="justify-start text-base"
                      asChild
                    >
                      <Link href={item.href} onClick={() => setOpen(false)}>
                        {item.label}
                      </Link>
                    </Button>
                  )
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
