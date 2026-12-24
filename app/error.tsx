"use client"

import { Button } from "@/components/ui/button"
import { JamPage } from "@/components/jammed-printer"

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <JamPage
      code="ERR"
      file="job stopped"
      title="The print job stopped."
      actions={
        <>
          <Button size="lg" onClick={reset}>
            Try again
          </Button>
          {/* A full load, so nothing from the broken page is kept */}
          <Button
            size="lg"
            variant="outline"
            onClick={() => window.location.assign("/")}
          >
            Back to home
          </Button>
        </>
      }
    >
      Something went wrong on this page. Try again, or start over from the home
      page.
    </JamPage>
  )
}
