"use client"

import { motion } from "framer-motion"
import { Link2, PlugZap, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"

export default function RedditAccountsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Reddit Accounts</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Connect Reddit accounts to sync activity and run lead generation.
          </p>
        </div>
        <Button
          className="gap-2"
          onClick={() => {
            toast.message("OAuth coming next", {
              description: "In Phase 3 we’ll wire Reddit OAuth and store tokens in Supabase.",
            })
          }}
        >
          <Link2 className="h-4 w-4" />
          Connect Reddit Account
        </Button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="rounded-xl border bg-card/60 backdrop-blur"
      >
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div className="text-sm font-medium">Connected accounts</div>
          <div className="text-xs text-muted-foreground">0 accounts</div>
        </div>

        <div className="p-5">
          <div className="rounded-lg border bg-background/30 p-5">
            <div className="flex items-start gap-3">
              <div className="rounded-md border bg-background/40 p-2">
                <PlugZap className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">No Reddit accounts connected</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  Connect your first account to start syncing and generating leads.
                </div>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <Button className="gap-2" onClick={() => toast.message("OAuth coming next")}>
                    <Link2 className="h-4 w-4" />
                    Connect now
                  </Button>
                  <Button
                    variant="secondary"
                    className="gap-2"
                    onClick={() =>
                      toast.message("Token storage planned", {
                        description: "We’ll store encrypted access/refresh tokens and expiry timestamps.",
                      })
                    }
                  >
                    View schema
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Table header skeleton */}
          <div className="mt-6 overflow-hidden rounded-lg border">
            <div className="grid grid-cols-12 bg-background/30 px-4 py-3 text-xs text-muted-foreground">
              <div className="col-span-4">Account</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-3">Last sync</div>
              <div className="col-span-3 text-right">Actions</div>
            </div>
            <div className="px-4 py-6 text-sm text-muted-foreground">
              Once connected, your accounts will appear here with status and last sync time.
            </div>
          </div>

          {/* Example row (not connected yet) */}
          <div className="mt-3 rounded-lg border bg-background/20 px-4 py-3">
            <div className="grid grid-cols-12 items-center gap-2">
              <div className="col-span-4 text-sm text-muted-foreground">—</div>
              <div className="col-span-2">
                <span className="inline-flex items-center rounded-full border bg-background/40 px-2 py-1 text-xs text-muted-foreground">
                  Not connected
                </span>
              </div>
              <div className="col-span-3 text-xs text-muted-foreground">—</div>
              <div className="col-span-3 flex justify-end">
                <Button
                  variant="destructive"
                  size="sm"
                  className="gap-2"
                  disabled
                  title="Disconnect is available after connecting an account"
                >
                  <Trash2 className="h-4 w-4" />
                  Disconnect
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

