import type { Metadata } from "next"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { JamPage } from "@/components/jammed-printer"

export const metadata: Metadata = {
  title: "Page not found",
}

export default function NotFound() {
  return (
    <JamPage
      code="404"
      file="page not found"
      title="This page isn't on the printout."
      actions={
        <>
          <Button size="lg" nativeButton={false} role="link" render={<Link href="/studio" />}>
            Open the studio
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false} role="link"
            render={<Link href="/" />}
          >
            Back to home
          </Button>
        </>
      }
    >
      The link may be old or mistyped. Start a new print instead.
    </JamPage>
  )
}
