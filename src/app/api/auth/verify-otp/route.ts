import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { z } from "zod"
import crypto from "crypto"

import { createServerClient } from "@supabase/ssr"

import { createSupabaseAdminClient } from "@/lib/supabase/admin"
import { getEnv } from "@/lib/env"
import { hashOtp } from "@/lib/otp/crypto"
import { OTP_MAX_ATTEMPTS_PER_CODE } from "@/lib/otp/limits"

const bodySchema = z.object({
  email: z.string().trim().email(),
  token: z.string().trim().regex(/^\d{6}$/),
})

export async function POST(req: Request) {
  const json = await req.json().catch(() => null)
  const parsed = bodySchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 })
  }

  const sessionDebug = req.headers.get("x-session-debug") === "1" && process.env.NODE_ENV !== "production"

  const email = parsed.data.email.toLowerCase()
  const token = parsed.data.token

  const env = getEnv()
  if (!env.OTP_PEPPER) {
    return NextResponse.json({ error: "Server OTP not configured" }, { status: 500 })
  }

  const supabaseAdmin = createSupabaseAdminClient()

  // Find the latest un-used, un-expired OTP row for this email
  const { data: row, error } = await supabaseAdmin
    .from("email_otps")
    .select("id, otp_hash, expires_at, attempts, used_at")
    .eq("email", email)
    .is("used_at", null)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error || !row) {
    return NextResponse.json({ error: "Invalid or expired code" }, { status: 400 })
  }

  if (row.attempts >= OTP_MAX_ATTEMPTS_PER_CODE) {
    return NextResponse.json({ error: "Too many attempts. Request a new code." }, { status: 429 })
  }

  const isExpired = new Date(row.expires_at).getTime() <= Date.now()
  if (isExpired) {
    return NextResponse.json({ error: "Code expired. Request a new one." }, { status: 400 })
  }

  const expected = row.otp_hash
  const actual = hashOtp(email, token, env.OTP_PEPPER)

  const match = timingSafeEqualHex(expected, actual)
  if (!match) {
    await supabaseAdmin.from("email_otps").update({ attempts: row.attempts + 1 }).eq("id", row.id)
    return NextResponse.json({ error: "Invalid or expired code" }, { status: 400 })
  }

  // Mark OTP as used
  await supabaseAdmin
    .from("email_otps")
    .update({ used_at: new Date().toISOString(), attempts: row.attempts + 1 })
    .eq("id", row.id)

  // Create (or ensure) Supabase Auth user exists (no Supabase email sending here)
  await supabaseAdmin.auth.admin.createUser({
    email,
    email_confirm: true,
  })

  // Create a Supabase session cookie WITHOUT sending emails:
  // We generate a magic link server-side and immediately exchange it for a session.
  // This avoids Supabase email delivery entirely while still using Supabase Auth sessions.
  const link = await supabaseAdmin.auth.admin.generateLink({
    type: "magiclink",
    email,
  })

  const props = link.data?.properties
  const hashedToken = props?.hashed_token
  const emailOtp = props?.email_otp
  const actionLink = props?.action_link

  if (!emailOtp && !hashedToken && !actionLink) {
    return NextResponse.json({ error: "Failed to create session" }, { status: 500 })
  }

  // Prefer using the generated email OTP if present; it verifies via "email" without any email delivery.
  // Otherwise fallback to hashed token + verification type.
  let verifyToken = emailOtp ?? hashedToken ?? null
  let verifyType: string = emailOtp ? "email" : (props?.verification_type ?? "magiclink")
  let parsedFromUrlToken: string | null = null
  let parsedFromUrlType: string | null = null

  if (!verifyToken && actionLink) {
    const url = new URL(actionLink)
    parsedFromUrlToken = url.searchParams.get("token_hash") ?? url.searchParams.get("token")
    parsedFromUrlType = url.searchParams.get("type")
    verifyToken = parsedFromUrlToken
    verifyType = parsedFromUrlType ?? verifyType
  }

  if (!verifyToken) return NextResponse.json({ error: "Failed to create session" }, { status: 500 })

  if (sessionDebug) {
    return NextResponse.json({
      debug: {
        hasHashedToken: !!hashedToken,
        hasActionLink: !!actionLink,
        verifyType,
        verifyTokenLength: verifyToken.length,
        parsedFromUrlType,
        parsedFromUrlTokenLength: parsedFromUrlToken?.length ?? null,
        // Only expose safe property names (no full URLs)
        propertyKeys: props ? Object.keys(props) : null,
      },
    })
  }

  // Exchange link token for session using server client with cookie setter
  const cookieStore = cookies()
  const response = NextResponse.json({ ok: true })

  const supabase = createServerClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options)
        })
      },
    },
  })

  const { error: verifyError } = await supabase.auth.verifyOtp({
    email,
    token: verifyToken,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    type: verifyType as any,
  })

  if (verifyError) {
    const message =
      process.env.NODE_ENV !== "production"
        ? `Failed to create session: ${verifyError.message}`
        : "Failed to create session"
    return NextResponse.json({ error: message }, { status: 500 })
  }

  return response
}

function timingSafeEqualHex(a: string, b: string) {
  // constant-time compare for hex strings
  const bufA = Buffer.from(a, "hex")
  const bufB = Buffer.from(b, "hex")
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}

