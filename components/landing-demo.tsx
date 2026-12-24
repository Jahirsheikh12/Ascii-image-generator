"use client"

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react"
import { useTheme } from "next-themes"
import { toast } from "sonner"
import { ArrowClockwiseIcon, ArrowRightIcon, ImageIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DEFAULT_IMAGE_OPTIONS,
  imageToAscii,
  isLightColor,
  loadImageFile,
} from "@/lib/image-to-ascii"
import {
  COLOR_THEMES,
  DEFAULT_SETTINGS,
  type ColorTheme,
  type GeneratorSettings,
} from "@/lib/ascii-data"
import { printReveal, renderAsciiToCanvas } from "@/lib/render-ascii"
import { useIsMobile } from "@/hooks/use-mobile"
import { PresetSwatches, SliderRow } from "@/components/controls"
import { Printer } from "@/components/printer"

// Printed lines are 1.2em tall and JetBrains Mono advances 0.6em,
// so one character cell is half as wide as it is tall.
const LINE = 1.2
const CHAR_ASPECT = 0.6 / LINE

const noop = () => () => {}
const useMounted = () => useSyncExternalStore(noop, () => true, () => false)

const STARS = [
  [58, 52, 4], [540, 70, 5], [596, 318, 4], [96, 300, 5],
  [470, 26, 3], [24, 236, 4], [612, 196, 3], [300, 326, 3],
] as const

/** A lit, ringed planet drawn on a canvas: the sample every visitor sees first. */
function drawPlanet(): HTMLCanvasElement {
  const c = document.createElement("canvas")
  c.width = 520
  // Cropped close to the planet so prints carry few blank rows
  c.height = 340
  const ctx = c.getContext("2d")!
  const cx = 320
  const cy = 170
  const r = 128
  // Centers the planet on the cropped sheet
  ctx.translate(-60, 0)

  ctx.fillStyle = "#6b6b6b"
  for (const [x, y, s] of STARS) ctx.fillRect(x, y, s, s)

  const ring = (front: boolean) => {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(-0.36)
    ctx.scale(1, 0.3)
    const [a0, a1] = front ? [0, Math.PI] : [Math.PI, Math.PI * 2]
    for (const [radius, width, shade] of [
      [r * 1.9, 26, "#8c8c8c"],
      [r * 1.55, 12, "#4a4a4a"],
    ] as const) {
      ctx.beginPath()
      ctx.arc(0, 0, radius, a0, a1)
      ctx.lineWidth = width
      ctx.strokeStyle = shade
      ctx.stroke()
    }
    ctx.restore()
  }

  ring(false)
  const body = ctx.createRadialGradient(
    cx - r * 0.42, cy - r * 0.46, r * 0.08,
    cx, cy, r
  )
  // Never reaches black or white, so the limb survives on light and dark paper
  body.addColorStop(0, "#ffffff")
  body.addColorStop(0.35, "#d2d2d2")
  body.addColorStop(0.75, "#5c5c5c")
  body.addColorStop(1, "#2a2a2a")
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fillStyle = body
  ctx.fill()
  // Cloud bands
  ctx.save()
  ctx.clip()
  ctx.translate(cx, cy)
  ctx.rotate(-0.36)
  ctx.fillStyle = "rgba(0,0,0,0.16)"
  for (const y of [-70, -26, 18, 58]) ctx.fillRect(-r, y, r * 2, 14)
  ctx.restore()
  ring(true)
  return c
}

function encodeShare(text: string, settings: Partial<GeneratorSettings>) {
  return btoa(encodeURIComponent(JSON.stringify({ text, settings })))
}

// ─── The picture on the page: the sample until a visitor drops a photo ───

interface Source {
  canvas: HTMLCanvasElement
  name: string
}
let current: Source | null = null
const listeners = new Set<() => void>()
const subscribe = (onChange: () => void) => {
  listeners.add(onChange)
  return () => listeners.delete(onChange)
}
const getSource = () =>
  (current ??= { canvas: drawPlanet(), name: "planet.png · sample" })
const setSource = (next: Source) => {
  current = next
  listeners.forEach((l) => l())
}
/** Shared by every section, so one photo prints down the whole page. Null on the server. */
const useSource = () => useSyncExternalStore(subscribe, getSource, () => null)

function useDark() {
  const mounted = useMounted()
  const { resolvedTheme } = useTheme()
  return mounted && resolvedTheme === "dark"
}

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

// ─── Hero: headline, two actions and the live printer ───

const HEADLINE = ["Print any", "photo as", "ASCII art."]

export function HeroPrinter() {
  const dark = useDark()
  const source = useSource()
  const fileRef = useRef<HTMLInputElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  // Each job feeds a fresh sheet
  const [job, setJob] = useState(0)
  const [dragging, setDragging] = useState(false)

  // Phones print narrower so the sample stays legible
  const columns = useIsMobile() ? 48 : 76

  const result = useMemo(
    () =>
      source
        ? imageToAscii(
            source.canvas,
            { ...DEFAULT_IMAGE_OPTIONS, columns },
            CHAR_ASPECT,
            !dark
          )
        : null,
    [source, columns, dark]
  )
  const rows = result ? result.text.split("\n").length : 0

  /** Tears the printed sheet off, then feeds the next one. */
  const print = useCallback(async (next?: Source) => {
    if (sheetRef.current && !reducedMotion())
      await sheetRef.current
        .animate(
          { transform: "translateY(-48px) rotate(-3deg)", opacity: 0 },
          { duration: 240, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" }
        )
        .finished.catch(() => {})
    if (next) setSource(next)
    setJob((j) => j + 1)
  }, [])

  const accept = useCallback(
    async (file?: File | null) => {
      if (!file) return
      if (!file.type.startsWith("image/")) {
        toast.error("That isn't an image. Try a JPG, PNG, WebP or GIF.")
        return
      }
      try {
        const { canvas } = await loadImageFile(file)
        await print({ canvas, name: file.name || "pasted image" })
      } catch {
        toast.error("Couldn't read that image. Try another file.")
      }
    },
    [print]
  )

  // Old share links pointed at "/": hand them to the studio. Section anchors
  // like #export name an element on this page and stay here.
  useEffect(() => {
    const hash = window.location.hash
    if (hash.length > 1 && !document.getElementById(hash.slice(1))) {
      window.location.replace("/studio" + hash)
    }
  }, [])

  // Paste or drop an image anywhere on the page
  useEffect(() => {
    const hasFiles = (e: DragEvent) => !!e.dataTransfer?.types.includes("Files")
    const onPaste = (e: ClipboardEvent) => {
      const file = Array.from(e.clipboardData?.files ?? []).find((f) =>
        f.type.startsWith("image/")
      )
      if (!file) return
      e.preventDefault()
      accept(file)
    }
    const onEnter = (e: DragEvent) => hasFiles(e) && setDragging(true)
    const onOver = (e: DragEvent) => hasFiles(e) && e.preventDefault()
    const onLeave = (e: DragEvent) => !e.relatedTarget && setDragging(false)
    const onDrop = (e: DragEvent) => {
      if (!hasFiles(e)) return
      e.preventDefault()
      setDragging(false)
      accept(e.dataTransfer?.files[0])
    }
    window.addEventListener("paste", onPaste)
    window.addEventListener("dragenter", onEnter)
    window.addEventListener("dragover", onOver)
    window.addEventListener("dragleave", onLeave)
    window.addEventListener("drop", onDrop)
    return () => {
      window.removeEventListener("paste", onPaste)
      window.removeEventListener("dragenter", onEnter)
      window.removeEventListener("dragover", onOver)
      window.removeEventListener("dragleave", onLeave)
      window.removeEventListener("drop", onDrop)
    }
  }, [accept])

  const openInStudio = () => {
    if (!result) return window.location.assign("/studio")
    const hash = encodeShare(result.text, {
      fontSize: 12,
      lineHeight: LINE,
      foregroundColor: dark ? "#e3e9e0" : "#1f2620",
      backgroundColor: dark ? "#141a16" : "#f6f9f4",
    })
    window.location.assign("/studio#" + hash)
  }

  const pick = () => fileRef.current?.click()

  return (
    <section className="grid grid-cols-1 items-center gap-14 pt-12 pb-20 sm:pt-16 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-12 lg:gap-12 lg:py-12">
      <div className="lg:col-span-5">
        <h1 className="font-display text-[clamp(2.5rem,12.5vw,5rem)] leading-[0.96] lg:text-[clamp(3.25rem,5.6vw,4.5rem)]">
          {HEADLINE.map((line, i) => (
            <span
              key={line}
              className="line-mask whitespace-nowrap"
              style={{ "--i": i } as React.CSSProperties}
            >
              <span>{line} </span>
            </span>
          ))}
        </h1>
        <p className="settle-up mt-7 max-w-[40ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Drop an image and watch it print, line by line. Then style it and
          export it in the studio.
        </p>
        <div
          className="settle-up mt-8 flex flex-wrap gap-3"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          <Button size="lg" onClick={pick}>
            <ImageIcon className="size-4" />
            Choose a photo
          </Button>
          <Button size="lg" variant="outline" onClick={openInStudio}>
            Open in studio
            <ArrowRightIcon className="nudge size-4" />
          </Button>
        </div>
      </div>

      <Printer
        // The first job starts when the sample is ready, after hydration
        job={source ? job : "warm-up"}
        rows={rows}
        file={source?.name ?? "Loading sample"}
        sheetRef={sheetRef}
        className="mx-auto max-w-xl lg:col-span-7 lg:max-w-none"
        action={
          <Button
            size="sm"
            variant="outline"
            className="font-sans text-foreground"
            onClick={() => print()}
          >
            <ArrowClockwiseIcon className="size-3.5" />
            Reprint
          </Button>
        }
      >
        <button
          type="button"
          onClick={pick}
          aria-label="Choose a photo to print. You can also drop or paste one."
          className={cn(
            "@container-[size] absolute inset-0 cursor-pointer ring-inset transition-shadow [--pad:1.75rem] hover:ring-1 hover:ring-primary/50 sm:[--pad:2.25rem]",
            dragging && "ring-2 ring-primary"
          )}
        >
          <span className="grid size-full place-items-center">
            <pre
              className="m-0 text-left font-mono leading-[1.2] text-foreground"
              style={{
                // Fits any photo to the sheet, by width or by height
                fontSize: `min(calc((100cqw - 2 * var(--pad)) / ${columns * 0.6}), calc((100cqh - 2 * var(--pad)) / ${Math.max(rows, 1) * LINE}))`,
              }}
            >
              {result?.text}
            </pre>
          </span>
          {dragging && (
            <span className="absolute inset-0 grid place-items-center bg-background/85 font-display text-2xl">
              Release to print
            </span>
          )}
        </button>
      </Printer>
      <p role="status" className="sr-only">
        {job > 0 && source ? `Printed ${source.name}` : ""}
      </p>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          accept(e.target.files?.[0])
          e.target.value = ""
        }}
      />
    </section>
  )
}

// ─── Try a finish: the export engine running live on one canvas ───

const COARSE = 12
const FINE = 88

export function FinishPicker({ children }: { children: React.ReactNode }) {
  const source = useSource()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const underRef = useRef<HTMLCanvasElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  // Opens on a preset that differs from the hero's paper, so the section
  // shows a finish rather than repeating the demo; Fanfold is one swatch away
  const [theme, setTheme] = useState<ColorTheme>(
    () => COLOR_THEMES.find((t) => t.name === "Classic")!
  )
  // Starts coarse and sharpens the first time the panel is on screen
  const [columns, setColumns] = useState(COARSE)
  const developing = useRef(0)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        if (reducedMotion()) return setColumns(FINE)
        const start = performance.now()
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / 1800)
          // Ease in, so the blocky start is readable
          setColumns(Math.round((COARSE + (FINE - COARSE) * t * t) / 4) * 4)
          if (t < 1) developing.current = requestAnimationFrame(step)
        }
        developing.current = requestAnimationFrame(step)
      },
      { threshold: 0.5 }
    )
    io.observe(panelRef.current!)
    return () => {
      io.disconnect()
      cancelAnimationFrame(developing.current)
    }
  }, [])

  const lightPaper = isLightColor(theme.background)
  const text = useMemo(
    () =>
      source
        ? imageToAscii(
            source.canvas,
            { ...DEFAULT_IMAGE_OPTIONS, columns },
            CHAR_ASPECT,
            lightPaper
          ).text
        : "",
    [source, columns, lightPaper]
  )

  useEffect(() => {
    if (!text) return
    let cancelled = false
    // Wait for the web font so the canvas measures the real glyphs
    document.fonts.ready.then(() => {
      if (cancelled || !canvasRef.current) return
      renderAsciiToCanvas(canvasRef.current, text, {
        ...DEFAULT_SETTINGS,
        // Fewer columns print larger characters on the same sheet
        fontSize: 640 / (columns * 0.6),
        lineHeight: LINE,
        padding: 36,
        foregroundColor: theme.foreground,
        backgroundColor: theme.background,
        useGradient: !!theme.gradient,
        gradientColor1: theme.gradient?.[0] ?? DEFAULT_SETTINGS.gradientColor1,
        gradientColor2: theme.gradient?.[1] ?? DEFAULT_SETTINGS.gradientColor2,
      })
    })
    return () => {
      cancelled = true
    }
  }, [text, columns, theme])

  const pick = (t: ColorTheme) => {
    if (t === theme) return
    const [canvas, under] = [canvasRef.current, underRef.current]
    if (canvas?.width && under) {
      // Keep the old finish underneath while the new one prints over it
      under.width = canvas.width
      under.height = canvas.height
      under.getContext("2d")!.drawImage(canvas, 0, 0)
      printReveal(canvas)
    }
    setTheme(t)
  }

  return (
    // Phones read heading → canvas → controls; wide screens put the canvas
    // beside the heading and controls
    <div className="grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-9">
      <div className="lg:col-span-4">{children}</div>
      <div className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
        <div
          ref={panelRef}
          className="relative aspect-[4/3] bg-housing ring-1 ring-border sm:aspect-[16/10] lg:aspect-auto lg:h-full"
        >
          <div className="absolute inset-6 sm:inset-12">
            <canvas
              ref={underRef}
              aria-hidden="true"
              className="absolute inset-0 size-full object-contain"
            />
            <canvas
              ref={canvasRef}
              role="img"
              aria-label={`Live preview in the ${theme.name} preset at ${columns} columns`}
              className="absolute inset-0 size-full! object-contain drop-shadow-[0_18px_28px_var(--shadow)]"
            />
          </div>
        </div>
      </div>
      <div className="space-y-7 lg:col-span-4 lg:row-start-2">
        <PresetSwatches
          isActive={(t) => t === theme}
          onPick={pick}
          className="grid-cols-4 sm:grid-cols-6 lg:grid-cols-4"
        />
        <SliderRow
          label="Columns"
          display={columns}
          value={columns}
          onChange={(v) => {
            cancelAnimationFrame(developing.current)
            setColumns(v)
          }}
          min={COARSE}
          max={160}
          step={4}
        />
      </div>
    </div>
  )
}

// ─── Close: the page's photo on a folded sheet that opens as you scroll ───

const FOLD_COLUMNS = 64
const FOLD_ROWS = 7
const PANELS = 4

export function FoldedSheet() {
  const source = useSource()
  const dark = useDark()
  const lines = useMemo(() => {
    const total = FOLD_ROWS * PANELS
    if (!source) return Array<string>(total).fill("")
    const { width, height } = source.canvas
    // The widest print that still fits the sheet's rows
    const columns = Math.min(
      FOLD_COLUMNS,
      Math.floor((total * width) / (height * CHAR_ASPECT))
    )
    const art = imageToAscii(
      source.canvas,
      { ...DEFAULT_IMAGE_OPTIONS, columns },
      CHAR_ASPECT,
      !dark
    ).text.split("\n")
    const top = Math.max(0, Math.floor((total - art.length) / 2))
    const left = " ".repeat(Math.floor((FOLD_COLUMNS - columns) / 2))
    return Array.from({ length: total }, (_, i) =>
      art[i - top] ? left + art[i - top] : ""
    )
  }, [source, dark])

  const panel = (i: number): React.ReactNode =>
    i < PANELS && (
      <div className="fold-panel w-full">
        <div
          className={cn(
            "@container border-x border-t border-dashed border-form/60 bg-card px-[4%]",
            i === PANELS - 1 && "border-b"
          )}
        >
          <pre
            className="m-0 overflow-hidden font-mono leading-[1.2] text-foreground"
            style={{
              fontSize: `calc(100cqw / ${FOLD_COLUMNS * 0.6})`,
              height: `${FOLD_ROWS * LINE}em`,
            }}
          >
            {lines.slice(i * FOLD_ROWS, (i + 1) * FOLD_ROWS).join("\n")}
          </pre>
          {/* Every other panel faces away from the light */}
          {i % 2 === 1 && (
            <div className="absolute inset-0 bg-foreground/6 dark:bg-black/25" />
          )}
        </div>
        {panel(i + 1)}
      </div>
    )

  return (
    <div aria-hidden="true" className="fold-stage mx-auto aspect-[11/10] w-[94%]">
      {panel(0)}
    </div>
  )
}
