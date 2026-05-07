import * as React from "react"

import { cn } from "@/lib/utils/cn"

export function AppShell({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("min-h-dvh bg-background text-foreground", className)}>
      <div className="container py-6">{children}</div>
    </div>
  )
}

