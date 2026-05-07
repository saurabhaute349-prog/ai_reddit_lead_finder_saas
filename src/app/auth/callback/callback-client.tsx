"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"

import { AuthCard } from "@/components/auth/auth-card"
import { LoadingOverlay } from "@/components/auth/loading-overlay"
import { DEFAULT_APP_ROUTE, sanitizeNext } from "@/lib/auth/redirects"
import { exchangeCodeForSession } from "@/lib/supabase/auth"

export function CallbackClient() {
  const router = useRouter()
  const params = useSearchParams()

  const next = sanitizeNext(params.get("next")) ?? DEFAULT_APP_ROUTE
  const code = params.get("code")

  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    let cancelled = false

    async function run() {
      try {
        if (!code) {
          toast.error("Missing OAuth code. Please try again.")
          router.replace(`/auth?next=${encodeURIComponent(next)}`)
          return
        }
        const { error } = await exchangeCodeForSession(code)
        if (error) {
          toast.error(error.message)
          router.replace(`/auth?next=${encodeURIComponent(next)}`)
          return
        }
        router.replace(next)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [code, next, router])

  return (
    <AuthCard title="Signing you in" description="Finishing authentication…" className="relative">
      <LoadingOverlay show={loading} label="Completing sign-in…" className="rounded-2xl" />
      <p className="text-sm text-muted-foreground">You’ll be redirected automatically.</p>
    </AuthCard>
  )
}

