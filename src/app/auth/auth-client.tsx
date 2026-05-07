"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"

import { AuthCard } from "@/components/auth/auth-card"
import { AuthForm } from "@/components/auth/auth-form"
import { AUTH_ROUTES, DEFAULT_APP_ROUTE, sanitizeNext } from "@/lib/auth/redirects"

export function AuthClient() {
  const router = useRouter()
  const params = useSearchParams()
  const next = sanitizeNext(params.get("next")) ?? DEFAULT_APP_ROUTE

  return (
    <AuthCard
      title="Welcome back"
      description="Sign in with Google or get a one-time password (OTP) on email."
    >
      <AuthForm
        nextPath={next}
        onOtpSent={(email) => {
          router.push(`${AUTH_ROUTES.verify}?email=${encodeURIComponent(email)}&next=${encodeURIComponent(next)}`)
        }}
      />
    </AuthCard>
  )
}

