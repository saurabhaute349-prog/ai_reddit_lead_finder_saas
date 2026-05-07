import { NextResponse } from "next/server"
import { z } from "zod"

import { createSupabaseAdminClient } from "@/lib/supabase/admin"
import { getResend } from "@/lib/email/resend"
import { getEnv } from "@/lib/env"
import { generateOtp6, hashOtp } from "@/lib/otp/crypto"
import { OTP_EXPIRY_MINUTES, OTP_RESEND_COOLDOWN_SECONDS } from "@/lib/otp/limits"

const bodySchema = z.object({
  email: z.string().trim().email(),
})

export async function POST(req: Request) {
  const json = await req.json().catch(() => null)
  const parsed = bodySchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 })
  }

  const debug = req.headers.get("x-otp-debug") === "1" && process.env.NODE_ENV !== "production"

  const email = parsed.data.email.toLowerCase()
  const env = getEnv()
  if (!env.OTP_PEPPER) {
    return NextResponse.json({ error: "Server OTP not configured" }, { status: 500 })
  }

  const supabaseAdmin = createSupabaseAdminClient()

  // Cooldown: enforce 60s resend minimum per PRD
  const { data: lastRow } = await supabaseAdmin
    .from("email_otps")
    .select("last_sent_at, used_at")
    .eq("email", email)
    .order("last_sent_at", { ascending: false })
    .limit(1)
    .maybeSingle()

  if (lastRow?.last_sent_at) {
    const lastSentMs = new Date(lastRow.last_sent_at).getTime()
    const diffSeconds = Math.floor((Date.now() - lastSentMs) / 1000)
    if (diffSeconds < OTP_RESEND_COOLDOWN_SECONDS) {
      return NextResponse.json(
        { error: `Please wait ${OTP_RESEND_COOLDOWN_SECONDS - diffSeconds}s before resending.` },
        { status: 429 },
      )
    }
  }

  const otp = generateOtp6()
  const otpHash = hashOtp(email, otp, env.OTP_PEPPER)
  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000).toISOString()

  const { error: insertError } = await supabaseAdmin.from("email_otps").insert({
    email,
    otp_hash: otpHash,
    expires_at: expiresAt,
    last_sent_at: new Date().toISOString(),
  })
  if (insertError) {
    return NextResponse.json({ error: "Failed to create OTP" }, { status: 500 })
  }

  const resend = getResend()
  const { error: emailError } = await resend.emails.send({
    from: "RedditLeads <onboarding@resend.dev>",
    to: [email],
    subject: "Your RedditLeads login code",
    text: `Your RedditLeads login code is ${otp}. It expires in ${OTP_EXPIRY_MINUTES} minutes.`,
  })

  if (emailError) {
    const message =
      process.env.NODE_ENV !== "production"
        ? `Failed to send OTP email: ${emailError.message}`
        : "Failed to send OTP email"
    return NextResponse.json({ error: message }, { status: 502 })
  }

  return NextResponse.json(debug ? { ok: true, debugOtp: otp } : { ok: true })
}

