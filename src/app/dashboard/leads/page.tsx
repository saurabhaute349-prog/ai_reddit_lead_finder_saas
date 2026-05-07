"use client"

import { motion } from "framer-motion"
import { ExternalLink, Filter, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function LeadsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Leads</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review detected leads from your keywords and subreddits.
        </p>
      </div>

      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-[420px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search username, subreddit, keyword…" className="pl-9" />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
          <Button variant="secondary" size="sm">
            Export (soon)
          </Button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden rounded-xl border bg-card/60 backdrop-blur"
      >
        <div className="grid grid-cols-12 border-b bg-background/30 px-4 py-3 text-xs text-muted-foreground">
          <div className="col-span-3">Username</div>
          <div className="col-span-2">Subreddit</div>
          <div className="col-span-2">Keyword</div>
          <div className="col-span-3">Post</div>
          <div className="col-span-2 text-right">Status</div>
        </div>

        <div className="p-6">
          <div className="rounded-lg border bg-background/30 p-5">
            <div className="text-sm font-medium">No leads yet</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Add keywords and connect Reddit to start detecting leads.
            </div>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Button asChild>
                <a href="/dashboard/keywords">Add keywords</a>
              </Button>
              <Button variant="secondary" asChild>
                <a href="/dashboard/reddit-accounts">Connect Reddit</a>
              </Button>
            </div>
          </div>

          <div className="mt-6 rounded-lg border bg-background/20 px-4 py-4 text-sm text-muted-foreground">
            Example lead row will appear here. Each lead contains: username, subreddit, keyword, post title, detected_at,
            and status.
          </div>

          <div className="mt-3 rounded-lg border bg-background/20 px-4 py-3">
            <div className="grid grid-cols-12 items-center gap-2">
              <div className="col-span-3 text-sm text-muted-foreground">u/—</div>
              <div className="col-span-2 text-xs text-muted-foreground">r/—</div>
              <div className="col-span-2 text-xs text-muted-foreground">—</div>
              <div className="col-span-3 truncate text-xs text-muted-foreground">—</div>
              <div className="col-span-2 flex items-center justify-end gap-2">
                <span className="inline-flex items-center rounded-full border bg-background/40 px-2 py-1 text-xs text-muted-foreground">
                  New
                </span>
                <Button variant="secondary" size="icon" disabled title="Open profile (available when leads exist)">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

