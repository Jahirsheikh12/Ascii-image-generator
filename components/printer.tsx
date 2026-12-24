import { cn } from "@/lib/utils"

/** Front of the machine: platen knobs, output lip and the print head's window. */
function Deck() {
  return (
    <svg
      viewBox="0 0 640 100"
      fill="none"
      aria-hidden="true"
      className="vector relative -mt-2.5 block w-full overflow-visible stroke-form"
      strokeWidth="1.5"
    >
      {/* Platen shaft and knurled knobs */}
      <path d="M22 44h20M22 56h20M598 44h20M598 56h20" />
      {[1, 619].map((x) => (
        <g key={x}>
          <rect x={x} y="26" width="20" height="48" rx="5" className="fill-bar" />
          <svg x={x} y="29" width="20" height="42" className="overflow-hidden">
            <g className="printer-knob">
              {[4, 12, 20, 28, 36, 44].map((y) => (
                <path key={y} d={`M4 ${y}h12`} />
              ))}
            </g>
          </svg>
        </g>
      ))}

      <path
        d="M52 6h536a12 12 0 0 1 12 12v90H40V18A12 12 0 0 1 52 6Z"
        className="fill-card"
      />
      {/* Output lip the sheet rises from */}
      <rect x="66" y="1" width="508" height="11" rx="5.5" className="fill-foreground stroke-none" />

      {/* Print head on its rail, over a ten-column ruler */}
      <rect x="88" y="32" width="464" height="34" rx="6" className="fill-housing" />
      <path d="M96 49h448" className="stroke-form/50" />
      <path
        d={Array.from({ length: 17 }, (_, i) => `M${104 + i * 27} 74v${i % 4 ? 4 : 8}`).join("")}
        className="stroke-form/60"
      />
      <g className="printer-head" style={{ "--travel": "392px" } as React.CSSProperties}>
        <rect x="98" y="39" width="52" height="20" rx="4" className="fill-primary stroke-none" />
        <path d="M108 45v8M116 45v8M124 45v8M132 45v8M140 45v8" className="stroke-primary-foreground/70" />
      </g>
    </svg>
  )
}

/** Folded paper bunched up at the slot, for the jam. */
function Crumple() {
  return (
    <svg
      viewBox="0 0 500 70"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="vector absolute inset-x-[10%] bottom-0 h-[20%] w-[80%] overflow-visible stroke-form"
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <g className="printer-crumple">
        <path d="M6 4 494 0 470 20 34 26Z" className="fill-bar" />
        <path d="M34 26 470 20 498 40 2 46Z" className="fill-card" />
        <path d="M2 46 498 40 476 58 26 62Z" className="fill-bar" />
        <path d="M26 62 476 58 500 76 0 76Z" className="fill-card" />
      </g>
    </svg>
  )
}

/**
 * The Fanfold line printer. Changing `job` feeds a new sheet; every part then
 * runs on the same --rows / --print-duration clock in motion.css.
 */
export function Printer({
  job,
  rows,
  jam = false,
  file,
  action,
  sheetRef,
  children,
  className,
}: {
  job: string | number
  rows: number
  jam?: boolean
  file: string
  action: React.ReactNode
  sheetRef?: React.Ref<HTMLDivElement>
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn("w-full", className)}
      style={
        {
          "--rows": Math.max(rows, 1),
          "--print-duration": `${Math.min(2.6, Math.max(0.9, rows * 0.08))}s`,
        } as React.CSSProperties
      }
    >
      <div className="printer-window relative h-[clamp(15rem,62vw,22rem)] lg:h-[clamp(18rem,28vw,25rem)]">
        <div
          key={job}
          ref={sheetRef}
          data-jam={jam || undefined}
          className="printer-sheet absolute inset-x-[12%] inset-y-0 bg-card shadow-[0_24px_60px_-30px_var(--shadow)] ring-1 ring-border"
        >
          <div aria-hidden="true" className="perforation absolute inset-x-0 top-5 h-px" />
          {children}
        </div>
        {jam && <Crumple key={`${job}-crumple`} />}
      </div>

      <Deck key={`${job}-deck`} />

      <div className="relative mx-[2.5%] -mt-px flex min-h-14 items-center gap-3 rounded-[10px] border-[1.5px] border-form bg-card px-3 py-2 font-mono text-xs text-form sm:gap-4 sm:px-4">
        <span
          key={`${job}-status`}
          aria-hidden="true"
          className="flex shrink-0 items-center gap-2 tabular"
        >
          <span className={cn("size-2 rounded-full", jam ? "bg-destructive" : "bg-primary")} />
          {jam ? (
            <span className="text-destructive">Paper jam</span>
          ) : (
            <>
              <span className="hidden sm:grid">
                <span className="printer-busy col-start-1 row-start-1">Printing</span>
                <span className="printer-ready col-start-1 row-start-1">Ready</span>
              </span>
              <span>
                <span className="printer-row" />/{rows}
              </span>
            </>
          )}
        </span>
        <span className="min-w-0 flex-1 truncate text-right text-muted-foreground">
          {file}
        </span>
        {action}
      </div>
      {/* Feet */}
      <div aria-hidden="true" className="mx-[9%] flex justify-between">
        <span className="h-1.5 w-10 rounded-b-[4px] bg-form" />
        <span className="h-1.5 w-10 rounded-b-[4px] bg-form" />
      </div>
    </div>
  )
}
