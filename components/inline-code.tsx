/** Text with `code` in backticks. */
export function InlineCode({ text }: { text: string }) {
  return text.split("`").map((part, i) =>
    i % 2 ? (
      <code
        key={i}
        className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.875em]"
      >
        {part}
      </code>
    ) : (
      part
    )
  )
}
