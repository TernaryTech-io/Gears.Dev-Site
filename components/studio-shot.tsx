import Image from "next/image"

import { cn } from "@/lib/utils"

/**
 * A picture of the Studio (npm run shots), in the visitor's own mode. Only the one that shows is
 * downloaded: the other is hidden, and lazy. On a phone the whole window would be too small to
 * read, so it's enlarged, and `phone` moves it (top and left classes) to the part that matters.
 */
export function StudioShot({
  name,
  alt,
  phone,
}: {
  name: string
  alt: string
  phone: string
}) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-muted sm:aspect-[16/10]">
      {(["light", "dark"] as const).map((mode) => (
        <Image
          key={mode}
          src={`/studio/${name}-${mode}.png`}
          alt={alt}
          width={2880}
          height={1800}
          sizes="(max-width: 639px) 230vw, (max-width: 1200px) 100vw, 1140px"
          className={cn(
            "absolute h-auto w-[230%] max-w-none sm:top-0 sm:left-0 sm:w-full",
            phone,
            mode === "light" ? "dark:hidden" : "hidden dark:block"
          )}
        />
      ))}
    </div>
  )
}
