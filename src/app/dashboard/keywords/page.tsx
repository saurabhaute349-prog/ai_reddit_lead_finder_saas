"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type KeywordRow = {
  keyword: string
  subreddit: string
  enabled: boolean
}

export default function KeywordsPage() {
  const [keyword, setKeyword] = React.useState("")
  const [subreddit, setSubreddit] = React.useState("")
  const [rows, setRows] = React.useState<KeywordRow[]>([])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Keywords</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Add keywords + optional subreddits to detect lead intent.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="rounded-xl border bg-card/60 p-5 backdrop-blur"
      >
        <div className="text-sm font-medium">Add keyword</div>
        <div className="mt-3 grid gap-2 md:grid-cols-3">
          <Input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Keyword (e.g. 'need CRM')" />
          <Input
            value={subreddit}
            onChange={(e) => setSubreddit(e.target.value)}
            placeholder="Target subreddit (optional, e.g. 'sales')"
          />
          <Button
            className="gap-2"
            onClick={() => {
              const k = keyword.trim()
              const s = subreddit.trim()
              if (!k) {
                toast.error("Enter a keyword")
                return
              }
              setRows((prev) => [{ keyword: k, subreddit: s, enabled: true }, ...prev])
              setKeyword("")
              setSubreddit("")
              toast.success("Keyword added (local demo)")
            }}
          >
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
        <div className="mt-2 text-xs text-muted-foreground">
          This UI is wired; next step is persisting to Supabase with server actions.
        </div>
      </motion.div>

      <div className="overflow-hidden rounded-xl border bg-card/60 backdrop-blur">
        <div className="grid grid-cols-12 border-b bg-background/30 px-4 py-3 text-xs text-muted-foreground">
          <div className="col-span-5">Keyword</div>
          <div className="col-span-4">Subreddit</div>
          <div className="col-span-2">Enabled</div>
          <div className="col-span-1 text-right"> </div>
        </div>

        {rows.length === 0 ? (
          <div className="p-6">
            <div className="rounded-lg border bg-background/30 p-5">
              <div className="text-sm font-medium">No keywords yet</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Add your first keyword to start lead detection.
              </div>
            </div>
          </div>
        ) : (
          <div className="divide-y">
            {rows.map((r, idx) => (
              <div key={`${r.keyword}-${idx}`} className="grid grid-cols-12 items-center px-4 py-3 text-sm">
                <div className="col-span-5">{r.keyword}</div>
                <div className="col-span-4 text-muted-foreground">{r.subreddit ? `r/${r.subreddit}` : "All subreddits"}</div>
                <div className="col-span-2">
                  <button
                    type="button"
                    className="inline-flex items-center rounded-full border bg-background/40 px-2 py-1 text-xs text-muted-foreground hover:text-foreground"
                    onClick={() =>
                      setRows((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, enabled: !x.enabled } : x)),
                      )
                    }
                  >
                    {r.enabled ? "Enabled" : "Disabled"}
                  </button>
                </div>
                <div className="col-span-1 flex justify-end">
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => {
                      setRows((prev) => prev.filter((_, i) => i !== idx))
                      toast.success("Deleted (local demo)")
                    }}
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

