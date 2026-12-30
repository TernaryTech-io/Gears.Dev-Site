export function PageHeader({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="container-page pt-16 pb-12 sm:pt-24 sm:pb-16">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-pretty text-muted-foreground">
        {children}
      </p>
    </div>
  )
}
