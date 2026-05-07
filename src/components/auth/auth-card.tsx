"use client"

import * as React from "react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils/cn"

export function AuthCard({
  title,
  description,
  children,
  className,
}: {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border/70 bg-card/40 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_16px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl",
        className,
      )}
    >
      {/* Subtle glass highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_60%_at_0%_0%,rgba(255,69,0,0.10),transparent_60%),radial-gradient(120%_60%_at_100%_0%,rgba(124,58,237,0.10),transparent_55%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]">
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent" />
      </div>

      <div className="relative">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}
        <div className="mt-6">{children}</div>
      </div>
    </motion.section>
  )
}

