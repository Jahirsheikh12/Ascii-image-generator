"use client"

import { fontVariables } from "./fonts"
import "./globals.css"
import "./motion.css"
import ErrorPage from "./error"

/** Replaces the root layout when the layout itself fails, so it brings its own shell. */
export default function GlobalError(props: { error: Error; reset: () => void }) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="antialiased">
        <title>Something went wrong · Fanfold</title>
        <ErrorPage {...props} />
      </body>
    </html>
  )
}
