import { ASCII_TEMPLATES, COLOR_THEMES } from "@/lib/ascii-data"
import { cn } from "@/lib/utils"

// Line illustrations in the wordmark's hand: form-green strokes, mint and card
// fills. They rest finished; motion.css plays them inside an <InView>.

const CAT = ASCII_TEMPLATES[0].art.split("\n")

function Art({
  x,
  y,
  size,
  fill,
}: {
  x: number
  y: number
  size: number
  fill?: string
}) {
  return (
    <text
      xmlSpace="preserve"
      stroke="none"
      fontSize={size}
      className={cn("font-mono", !fill && "fill-foreground")}
      style={{ fill, fontVariantLigatures: "none", whiteSpace: "pre" }}
    >
      {CAT.map((line, i) => (
        <tspan key={i} x={x} y={y + i * size * 1.2}>
          {line}
        </tspan>
      ))}
    </text>
  )
}

function Scene({
  step,
  left,
  className,
  children,
}: {
  step: number
  /** Where the drawing starts, so it shares the text's left edge */
  left: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <svg
      viewBox={`${left} 0 256 190`}
      fill="none"
      aria-hidden="true"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      className={cn("vector block w-full max-w-72 stroke-form", className)}
      style={{ "--step": step } as React.CSSProperties}
    >
      {children}
    </svg>
  )
}

/** A photo slides into the slot and comes out as characters. */
export function DropScene({ className }: { className?: string }) {
  return (
    <Scene step={0} left={51} className={className}>
      {/* The nested svg clips the photo at the slot */}
      <svg width="320" height="118">
        <g className="beat beat-photo">
          <rect x="92" y="14" width="136" height="128" rx="3" className="fill-card" />
          <rect x="101" y="23" width="118" height="94" className="fill-bar" />
          <circle cx="190" cy="47" r="11" className="fill-card" />
          <path d="M101 104l34-42 25 30 16-18 43 40v14H101z" className="fill-form/25" />
        </g>
      </svg>
      <rect x="52" y="118" width="216" height="58" rx="9" className="fill-card" />
      <rect x="76" y="113" width="168" height="10" rx="5" className="fill-foreground stroke-none" />
      <rect x="74" y="136" width="172" height="26" rx="5" className="fill-housing" />
      <text
        x="84"
        y="154"
        xmlSpace="preserve"
        stroke="none"
        className="beat beat-chars fill-foreground font-mono text-[15px]"
        style={{ fontVariantLigatures: "none" }}
      >
        .:-=+*#%@*+=-:.
      </text>
      <path d="M78 176v7h22v-7M220 176v7h22v-7" className="fill-bar" />
    </Scene>
  )
}

const FINISHES = ["Fanfold", "Classic", "Sunset"].map(
  (name) => COLOR_THEMES.find((t) => t.name === name)!
)

/** The same print steps through three real presets. */
export function StyleScene({ className }: { className?: string }) {
  const [paper, classic, sunset] = FINISHES
  return (
    <Scene step={1} left={35} className={className}>
      {[
        [paper, ""],
        [classic, "beat beat-finish-a"],
        [sunset, "beat beat-finish-b"],
        [paper, "beat beat-finish-c"],
      ].map(([theme, beat], i) => {
        const t = theme as (typeof FINISHES)[number]
        return (
          <g key={i} className={beat as string}>
            <rect x="36" y="12" width="184" height="166" style={{ fill: t.background }} />
            <Art x={69} y={82} size={26} fill={t.foreground} />
          </g>
        )
      })}
      {FINISHES.map((t, i) => (
        <g key={t.name}>
          <rect x="250" y={33 + i * 46} width="32" height="32" rx="8" style={{ fill: t.background }} />
          <circle cx="266" cy={49 + i * 46} r="5" stroke="none" style={{ fill: t.foreground }} />
        </g>
      ))}
      <rect
        x="245"
        y="28"
        width="42"
        height="42"
        rx="12"
        strokeWidth="2.5"
        className="beat beat-ring stroke-primary"
      />
    </Scene>
  )
}

/** The sheet tears at the perforation and leaves in any format. */
export function ExportScene({ className }: { className?: string }) {
  return (
    <Scene step={2} left={57} className={className}>
      {/* Clipped where the sheet drops into the tray */}
      <svg width="320" height="160">
        <path d="M90 -2v24h140V-2" className="fill-card" />
        <path d="M90 22h140" strokeDasharray="6 4" className="stroke-form" />
        <g className="beat beat-sheet">
          <rect x="90" y="24" width="140" height="112" className="fill-card" />
          <Art x={116} y={72} size={20} />
        </g>
      </svg>
      <path d="M58 142v28a9 9 0 0 0 9 9h186a9 9 0 0 0 9-9v-28h-22a8 8 0 0 0-8 8v2a8 8 0 0 1-8 8H96a8 8 0 0 1-8-8v-2a8 8 0 0 0-8-8z" className="fill-card" />
      <rect x="204" y="98" width="68" height="28" rx="8" className="fill-primary stroke-none" />
      <svg x="204" y="99" width="68" height="26">
        <g className="beat beat-label">
          {["PNG", "JPEG", "WebP", "SVG", "PNG"].map((label, i) => (
            <text
              key={i}
              x="34"
              y={18 + i * 26}
              textAnchor="middle"
              stroke="none"
              className="fill-primary-foreground font-mono text-[14px] font-bold"
            >
              {label}
            </text>
          ))}
        </g>
      </svg>
    </Scene>
  )
}

const HEART = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"]

const FORMAT_ART = {
  // Every pixel kept
  PNG: HEART.flatMap((row, y) =>
    Array.from(row).map((on, x) =>
      on === "1" ? (
        <rect
          key={`${x}-${y}`}
          x={10 + x * 8}
          y={6 + y * 8}
          width="8"
          height="8"
          strokeWidth="1"
          className="fmt fmt-pixel fill-bar"
          style={{ "--i": x + y } as React.CSSProperties}
        />
      ) : null
    )
  ),
  // The quality slider trades detail for size
  JPEG: (
    <>
      <path d="M8 38V30h10v-8h10v-10h10v6h10v8h10v12z" className="fill-bar" />
      <path d="M8 38C22 34 24 12 34 12s14 18 34 26z" className="fmt fmt-smooth fill-bar" />
      <path d="M8 50h60" />
      <rect x="54" y="45" width="10" height="10" rx="2" className="fmt fmt-knob fill-background" />
    </>
  ),
  // The same picture in a smaller box
  WebP: (
    <>
      <rect x="10" y="6" width="56" height="48" rx="3" strokeDasharray="4 4" />
      <g className="fmt fmt-shrink">
        <rect x="10" y="6" width="56" height="48" rx="3" className="fill-bar" />
        <path d="M10 46l18-20 14 14 8-8 16 14" />
      </g>
    </>
  ),
  // A curve, not a picture of one
  SVG: (
    <>
      <path d="M12 46C12 10 64 50 64 14" pathLength={1} strokeWidth="2.5" className="fmt fmt-draw stroke-primary" />
      <g className="fmt fmt-handle" style={{ "--origin": "bottom" } as React.CSSProperties}>
        <path d="M12 46V16" className="stroke-form/60" />
        <circle cx="12" cy="13" r="3.5" className="fill-background" />
      </g>
      <g className="fmt fmt-handle" style={{ "--origin": "top" } as React.CSSProperties}>
        <path d="M64 14v30" className="stroke-form/60" />
        <circle cx="64" cy="47" r="3.5" className="fill-background" />
      </g>
      <rect x="8" y="42" width="8" height="8" className="fill-bar" />
      <rect x="60" y="10" width="8" height="8" className="fill-bar" />
    </>
  ),
}

export type FormatName = keyof typeof FORMAT_ART

export function FormatIllustration({ name, step }: { name: FormatName; step: number }) {
  return (
    <svg
      viewBox="0 0 76 60"
      fill="none"
      aria-hidden="true"
      strokeWidth="1.5"
      strokeLinejoin="round"
      className="vector -ml-1.5 block h-15 w-19 stroke-form"
      style={{ "--step": step } as React.CSSProperties}
    >
      {FORMAT_ART[name]}
    </svg>
  )
}

/** A blank sheet waiting in the slot, for the studio's empty state. */
export function BlankSheet({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 76"
      fill="none"
      aria-hidden="true"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      className={cn("vector stroke-form", className)}
    >
      <path d="M32 46V6h56v40" className="fill-card" />
      <path d="M32 14h56" strokeDasharray="4 3" />
      <path d="M42 26h2M52 26h2M62 26h2M72 26h2" className="stroke-form/60" />
      <rect x="14" y="46" width="92" height="24" rx="6" className="fill-card" />
      <rect x="25" y="42.5" width="70" height="7" rx="3.5" className="fill-foreground stroke-none" />
      <rect x="26" y="55" width="50" height="8" rx="2.5" className="fill-housing" />
      <circle cx="92" cy="59" r="2.5" className="fill-primary stroke-none" />
    </svg>
  )
}
