import crypto from "crypto"

export function generateOtp6() {
  const n = crypto.randomInt(0, 1_000_000)
  return n.toString().padStart(6, "0")
}

export function hashOtp(email: string, otp: string, pepper: string) {
  // SHA-256(email|otp|pepper) to prevent rainbow reuse across emails
  const input = `${email.toLowerCase()}|${otp}|${pepper}`
  return crypto.createHash("sha256").update(input).digest("hex")
}

