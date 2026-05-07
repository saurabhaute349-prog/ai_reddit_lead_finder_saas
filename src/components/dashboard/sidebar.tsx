"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils/cn"
import { DASHBOARD_NAV } from "@/components/dashboard/nav-items"

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden h-dvh w-[280px] shrink-0 border-r bg-background/60 px-4 py-5 backdrop-blur md:flex md:flex-col">
      <Link href="/dashboard" className="px-2">
        <div className="text-sm font-semibold tracking-wide">
          <span className="text-foreground">Reddit</span>
          <span className="text-primary">Leads</span>
        </div>
        <div className="mt-1 text-xs text-muted-foreground">Lead intelligence</div>
      </Link>

      <nav className="mt-6 flex flex-1 flex-col gap-1">
        {DASHBOARD_NAV.map(({ href, label, Icon }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`))
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "group flex items-center gap-3 rounded-md px-3 py-2 text-sm transition",
                "hover:bg-muted/50 hover:text-foreground",
                active ? "bg-muted text-foreground" : "text-muted-foreground",
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 transition",
                  active ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                )}
              />
              <span className="truncate">{label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-4 rounded-lg border bg-card/60 p-3 text-xs text-muted-foreground">
        Phase 3: Dashboard foundation is live.
      </div>
    </aside>
  )
}

