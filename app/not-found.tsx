import type { Metadata } from "next"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Wordmark } from "@/components/wordmark"
import { ThemeToggle } from "@/components/theme-toggle"
import { JammedPrinter } from "@/components/jammed-printer"

export const metadata: Metadata = {
  title: "Page not found",
}

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="bg-background shadow-[0_1px_0_var(--border)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Wordmark />
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-6xl grid-cols-1 flex-1 items-center gap-14 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
        <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.02]">
          This page isn&apos;t on the printout.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
          The link may be old or mistyped. Start a new print instead.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button size="lg" nativeButton={false} render={<Link href="/studio" />}>
            Open the studio
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<Link href="/" />}
          >
            Back to home
          </Button>
        </div>
        </div>
        <JammedPrinter className="mx-auto max-w-xl lg:col-span-7 lg:max-w-none" />
      </main>

      <footer className="mx-auto w-full max-w-6xl px-5 py-8 font-mono text-xs text-form sm:px-8">
        End of job.
      </footer>
    </div>
  )
}
