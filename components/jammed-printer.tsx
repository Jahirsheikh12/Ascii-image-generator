"use client"

import { useState } from "react"
import { ArrowClockwiseIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Printer } from "@/components/printer"
import { banner } from "@/lib/banner"

/** The 404 page's printer: the sheet always sticks at the same spot. */
export function JammedPrinter({ className }: { className?: string }) {
  const [job, setJob] = useState(0)
  return (
    <Printer
      job={job}
      rows={18}
      jam
      file="page not found"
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
          {banner("404")}
        </pre>
      </div>
    </Printer>
  )
}
