const pattern =
  /(\/\/\/.*$)|("[^"]*")|\b(namespace|public|partial|class|string|decimal|get|set|true)\b|\b(Job|RecordBase|IFieldDesk|DateOnly|Key|Technician(?=\?)|DataTypeFormat|DbRelationType|Required|MaxLength|DbIndex|DbFormat|DbColumn|DbHasOne)\b/g
const classes = ["code-comment", "code-string", "code-keyword", "code-type"]

/** A line of the sample's C#, colored. It knows only the words the sample uses. */
export function CSharpLine({ text }: { text: string }) {
  const parts: React.ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(pattern)) {
    parts.push(text.slice(last, match.index))
    const kind = match.slice(1).findIndex(Boolean)
    parts.push(
      <span key={match.index} className={classes[kind]}>
        {match[0]}
      </span>
    )
    last = match.index + match[0].length
  }
  parts.push(text.slice(last))
  return <>{parts}</>
}
