"use client"

import { motion } from "framer-motion"
import { ArrowRight, Link2, Sparkles } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"

function StatCard({
  label,
  value,
  hint,
}: {
  label: string
  value: string
  hint: string
}) {
  return (
    <div className="rounded-xl border bg-card/60 p-4 backdrop-blur">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-2 text-2xl font-semibold tracking-tight">{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{hint}</div>
    </div>
  )
}

export default function DashboardHomePage() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border bg-card/60 p-6 backdrop-blur">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-background/40 px-3 py-1 text-xs text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Phase 3 dashboard
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight">Welcome to RedditLeads</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Connect your Reddit account, add keywords, and start collecting leads.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button asChild className="gap-2">
              <Link href="/dashboard/reddit-accounts">
                <Link2 className="h-4 w-4" />
                Connect Reddit
              </Link>
            </Button>
            <Button asChild variant="secondary" className="gap-2">
              <Link href="/dashboard/keywords">
                Add keywords
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Leads" value="0" hint="No leads detected yet" />
        <StatCard label="Messages Sent" value="0" hint="Automations not configured" />
        <StatCard label="Connected Reddit Accounts" value="0" hint="Connect to begin syncing" />
        <StatCard label="Active Campaigns" value="0" hint="Create a campaign to message leads" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border bg-card/60 p-5 backdrop-blur lg:col-span-2">
          <div className="text-sm font-medium">Recent activity</div>
          <div className="mt-3 rounded-lg border bg-background/30 p-4 text-sm text-muted-foreground">
            No activity yet. Once you connect Reddit + add keywords, detections and sync events will show here.
          </div>
        </div>

        <div className="rounded-xl border bg-card/60 p-5 backdrop-blur">
          <div className="text-sm font-medium">Onboarding checklist</div>
          <div className="mt-3 space-y-2 text-sm">
            {[
              { label: "Connect a Reddit account", href: "/dashboard/reddit-accounts" },
              { label: "Add at least one keyword", href: "/dashboard/keywords" },
              { label: "Review leads", href: "/dashboard/leads" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg border bg-background/30 px-3 py-2 text-muted-foreground hover:bg-background/40 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
        <div className="rounded-xl border bg-card/60 p-5 backdrop-blur">
          <div className="text-sm font-medium">Quick actions</div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild variant="secondary" size="sm">
              <Link href="/dashboard/reddit-accounts">Manage Reddit accounts</Link>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link href="/dashboard/leads">View leads</Link>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <Link href="/dashboard/campaigns">Create campaign</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

