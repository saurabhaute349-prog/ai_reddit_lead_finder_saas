"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils/cn"
import { Spinner } from "@/components/ui/spinner"

export function LoadingOverlay({
  show,
  label = "Loading…",
  className,
}: {
  show: boolean
  label?: string
  className?: string
}) {
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className={cn(
            "absolute inset-0 z-20 grid place-items-center rounded-2xl bg-background/40 backdrop-blur-sm",
            className,
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          aria-live="polite"
          aria-busy="true"
        >
          <div className="flex items-center gap-3 rounded-full border border-border/60 bg-card/50 px-4 py-2 shadow-lg">
            <Spinner />
            <span className="text-sm text-foreground">{label}</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

