import { Resend } from "resend"

import { getEnv } from "@/lib/env"

export function getResend() {
  const env = getEnv()
  if (!env.RESEND_API_KEY) throw new Error("Missing RESEND_API_KEY")
  return new Resend(env.RESEND_API_KEY)
}

