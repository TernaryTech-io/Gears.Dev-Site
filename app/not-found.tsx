import Link from "next/link"

import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <>
      <PageHeader title="This page doesn't exist">
        The link may be old, or the address mistyped.
      </PageHeader>
      <div className="container-page pb-24">
        <Button asChild>
          <Link href="/">Go to the home page</Link>
        </Button>
      </div>
    </>
  )
}
