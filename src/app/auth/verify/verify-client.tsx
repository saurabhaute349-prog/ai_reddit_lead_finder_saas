"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"

import { AuthCard } from "@/components/auth/auth-card"
import { OTPInput } from "@/components/auth/otp-input"
import { OTPTimer } from "@/components/auth/otp-timer"
import { LoadingOverlay } from "@/components/auth/loading-overlay"
import { Button } from "@/components/ui/button"
import { sanitizeNext, DEFAULT_APP_ROUTE } from "@/lib/auth/redirects"
import { signInWithEmailOtp, verifyEmailOtp } from "@/lib/supabase/auth"

export function VerifyClient() {
  const router = useRouter()
  const params = useSearchParams()

  const email = params.get("email") ?? ""
  const next = sanitizeNext(params.get("next")) ?? DEFAULT_APP_ROUTE

  const [code, setCode] = React.useState("")
  const [isVerifying, setIsVerifying] = React.useState(false)
  const [invalid, setInvalid] = React.useState(false)

  const [canResend, setCanResend] = React.useState(false)
  const [resendKey, setResendKey] = React.useState(() => `${Date.now()}`)
  const [resending, setResending] = React.useState(false)

  React.useEffect(() => {
    if (!email) {
      toast.error("Missing email. Please request a new OTP.")
      router.replace(`/auth?next=${encodeURIComponent(next)}`)
    }
  }, [email, next, router])

  const verify = async (token: string) => {
    setIsVerifying(true)
    setInvalid(false)
    try {
      const { error } = await verifyEmailOtp(email, token)
      if (error) {
        setInvalid(true)
        toast.error(error.message)
        return
      }

      toast.success("Signed in successfully")
      router.replace(next)
    } finally {
      setIsVerifying(false)
    }
  }

  const resend = async () => {
    setResending(true)
    try {
      const { error } = await signInWithEmailOtp(email)
      if (error) {
        toast.error(error.message)
        return
      }
      toast.success("OTP resent")
      setCanResend(false)
      setResendKey(`${Date.now()}`)
      setCode("")
      setInvalid(false)
    } finally {
      setResending(false)
    }
  }

  return (
    <AuthCard
      title="Verify OTP"
      description={`Enter the 6‑digit code sent to ${email}.`}
      className="relative"
    >
      <LoadingOverlay show={isVerifying} label="Verifying…" />

      <div className="space-y-5">
        <OTPInput
          value={code}
          onChange={(v) => {
            setCode(v)
            if (invalid) setInvalid(false)
          }}
          onComplete={(v) => verify(v)}
          disabled={isVerifying}
          invalid={invalid}
        />

        <div className="flex flex-col gap-3">
          <Button
            type="button"
            className="w-full"
            onClick={() => verify(code)}
            disabled={isVerifying || code.replace(/\D/g, "").length !== 6}
          >
            Verify code
          </Button>

          <div className="flex items-center justify-between gap-3">
            {canResend ? (
              <button
                type="button"
                className="text-sm font-medium text-primary hover:brightness-110 disabled:opacity-60"
                disabled={resending || isVerifying}
                onClick={resend}
              >
                {resending ? "Resending…" : "Resend code"}
              </button>
            ) : (
              <OTPTimer runningKey={resendKey} onReady={() => setCanResend(true)} />
            )}

            <button
              type="button"
              className="text-sm text-muted-foreground hover:text-foreground"
              onClick={() => router.replace(`/auth?next=${encodeURIComponent(next)}`)}
              disabled={isVerifying}
            >
              Use a different email
            </button>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          If the code expired (10 minutes), request a new one.
        </p>
      </div>
    </AuthCard>
  )
}

