import type { Provider } from "@supabase/supabase-js"

import { createBrowserSupabaseClient } from "@/lib/supabase/browser"
import { AUTH_ROUTES } from "@/lib/auth/redirects"

export async function signInWithEmailOtp(email: string) {
  const res = await fetch("/api/auth/request-otp", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email }),
  })
  if (!res.ok) {
    const json = (await res.json().catch(() => null)) as { error?: string } | null
    return { data: null, error: new Error(json?.error ?? "Failed to send OTP") }
  }
  return { data: { ok: true }, error: null }
}

export async function verifyEmailOtp(email: string, token: string) {
  const res = await fetch("/api/auth/verify-otp", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, token }),
  })
  if (!res.ok) {
    const json = (await res.json().catch(() => null)) as { error?: string } | null
    return { data: null, error: new Error(json?.error ?? "Invalid code") }
  }
  return { data: { ok: true }, error: null }
}

export async function signInWithOAuth(provider: Provider, redirectTo: string) {
  const supabase = createBrowserSupabaseClient()
  return await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${window.location.origin}${AUTH_ROUTES.callback}?next=${encodeURIComponent(
        redirectTo,
      )}`,
    },
  })
}

export async function exchangeCodeForSession(code: string) {
  const supabase = createBrowserSupabaseClient()
  return await supabase.auth.exchangeCodeForSession(code)
}

