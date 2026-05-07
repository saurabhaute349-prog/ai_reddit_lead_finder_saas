"use client"

import * as React from "react"

import { RATE_LIMITS } from "@/constants/limits"

export function OTPTimer({
  cooldownSeconds = RATE_LIMITS.otpResendCooldownSeconds,
  onReady,
  runningKey,
}: {
  cooldownSeconds?: number
  onReady?: () => void
  /**
   * Change this value to restart timer (e.g. after resend).
   */
  runningKey: string
}) {
  const [secondsLeft, setSecondsLeft] = React.useState(cooldownSeconds)

  React.useEffect(() => {
    setSecondsLeft(cooldownSeconds)
  }, [cooldownSeconds, runningKey])

  React.useEffect(() => {
    if (secondsLeft <= 0) {
      onReady?.()
      return
    }
    const id = window.setInterval(() => setSecondsLeft((s) => s - 1), 1000)
    return () => window.clearInterval(id)
  }, [secondsLeft, onReady])

  const mm = Math.floor(secondsLeft / 60)
    .toString()
    .padStart(2, "0")
  const ss = Math.floor(secondsLeft % 60)
    .toString()
    .padStart(2, "0")

  return (
    <span aria-live="polite" className="tabular-nums text-xs text-muted-foreground">
      Resend available in {mm}:{ss}
    </span>
  )
}

