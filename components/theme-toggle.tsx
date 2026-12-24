"use client"

import { useSyncExternalStore } from "react"
import { flushSync } from "react-dom"
import { useTheme } from "next-themes"
import { MoonIcon, SunIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"

const noop = () => () => {}

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  // false on the server and during hydration, so both render the same icon
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const dark = mounted && resolvedTheme === "dark"
  const toggle = () => {
    const apply = () => setTheme(dark ? "light" : "dark")
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return apply()
    // The new theme prints down over the old one (see motion.css)
    document.startViewTransition(() => flushSync(apply))
  }
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className={className}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
    >
      {dark ? (
        <SunIcon className="icon-pop size-4" />
      ) : (
        <MoonIcon className="icon-pop size-4" />
      )}
    </Button>
  )
}
