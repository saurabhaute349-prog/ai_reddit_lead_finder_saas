"use client"

import { motion } from "framer-motion"

import { cn } from "@/lib/utils/cn"
import { DashboardMobileNav } from "@/components/dashboard/mobile-nav"
import { LogoutButton } from "@/components/dashboard/logout-button"

export function DashboardTopbar({ email }: { email: string | null }) {
  return (
    <div className="sticky top-0 z-40 border-b bg-background/60 backdrop-blur">
      <div className={cn("mx-auto flex h-14 max-w-[1400px] items-center gap-3 px-4 md:px-6")}>
        <DashboardMobileNav />

        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="flex min-w-0 flex-1 items-center"
        >
          <div className="truncate text-sm text-muted-foreground">
            Signed in as <span className="text-foreground">{email ?? "—"}</span>
          </div>
        </motion.div>

        <div className="flex items-center gap-2">
          <LogoutButton />
        </div>
      </div>
    </div>
  )
}

