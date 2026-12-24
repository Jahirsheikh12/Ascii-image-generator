"use client"

import { useState } from "react"
import { ArrowClockwiseIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Printer } from "@/components/printer"
import { ThemeToggle } from "@/components/theme-toggle"
import { Wordmark } from "@/components/wordmark"
import { banner } from "@/lib/banner"

/** A printer whose sheet always sticks at the same spot, with `code` printed on it. */
function JammedPrinter({
  code,
  file,
  className,
}: {
  code: string
  file: string
  className?: string
}) {
  const [job, setJob] = useState(0)
  return (
    <Printer
      job={job}
      rows={18}
      jam
      file={file}
      className={className}
      action={
        <Button
          size="sm"
          variant="outline"
          className="font-sans text-foreground"
          onClick={() => setJob((j) => j + 1)}
        >
          <ArrowClockwiseIcon className="size-3.5" />
          Reprint
        </Button>
      }
    >
      <div className="@container px-[16%] pt-[11%]">
        <pre
          aria-hidden="true"
          className="font-mono leading-[1.05] font-bold text-form select-none"
          style={{ fontSize: "calc(100cqw / 10.2)" }}
        >
          {banner(code)}
        </pre>
      </div>
    </Printer>
  )
}

/** Full-page message beside the jammed printer: the 404 and error pages. */
export function JamPage({
  code,
  file,
  title,
  actions,
  children,
}: {
  code: string
  file: string
  title: string
  actions: React.ReactNode
  children: React.ReactNode
}) {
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
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
          {children}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          {actions}
        </div>
        </div>
        <JammedPrinter code={code} file={file} className="mx-auto max-w-xl lg:col-span-7 lg:max-w-none" />
      </main>

      <footer className="mx-auto w-full max-w-6xl px-5 py-8 font-mono text-xs text-form sm:px-8">
        End of job.
      </footer>
    </div>
  )
}
