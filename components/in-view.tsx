"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Sets data-inview once its content is on screen, which starts the CSS
 * animations inside. Pointing at a [data-replay] child plays that child again.
 */
export function InView({
  children,
  ...props
}: React.ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        io.disconnect()
      },
      { threshold: 0.35 }
    )
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-inview={seen || undefined}
      onPointerOver={(e) => {
        const item = (e.target as Element).closest("[data-replay]")
        if (!item || item.contains(e.relatedTarget as Node | null)) return
        const animations = item.getAnimations({ subtree: true })
        const delay = (a: Animation) => Number(a.effect?.getTiming().delay ?? 0)
        // Let a beat that is already playing finish
        if (
          animations.some(
            (a) => a.playState === "running" && Number(a.currentTime) > delay(a)
          )
        )
          return
        const first = Math.min(...animations.map(delay))
        for (const a of animations) {
          // Skip the wait for its turn, keep the stagger inside the item
          a.currentTime = first
          a.play()
        }
      }}
      {...props}
    >
      {children}
    </div>
  )
}
