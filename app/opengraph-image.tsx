import { readFile } from "node:fs/promises"
import path from "node:path"
import { ImageResponse } from "next/og"

export const alt = "Gears: build the app visually, keep the C#"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpenGraphImage() {
  const logo = await readFile(
    path.join(process.cwd(), "app/og-logo.png"),
    "base64"
  )
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#ffffff",
        color: "#09090b",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 48 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn into a picture, not a page */}
        <img
          src={`data:image/png;base64,${logo}`}
          width={88}
          height={88}
          alt=""
        />
        Gears
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 92,
          lineHeight: 1.05,
          letterSpacing: -3,
        }}
      >
        <span>Build the app visually.</span>
        <span style={{ color: "#1447e6" }}>Keep the C#.</span>
      </div>
    </div>,
    size
  )
}
