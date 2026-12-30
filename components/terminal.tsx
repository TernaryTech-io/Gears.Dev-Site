export interface TerminalLine {
  command: string
  /** What it does, on the line above. */
  note?: string
}

export function Terminal({
  label,
  lines,
}: {
  label: string
  lines: TerminalLine[]
}) {
  return (
    <pre
      tabIndex={0}
      aria-label={label}
      className="overflow-x-auto rounded-2xl border bg-muted/40 p-5 font-mono text-[13px] leading-6 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <code>
        {lines.map((line, i) => (
          <span key={i} className="block [&+&]:mt-3">
            {line.note && (
              <span className="block text-muted-foreground"># {line.note}</span>
            )}
            <span className="block">{line.command}</span>
          </span>
        ))}
      </code>
    </pre>
  )
}
