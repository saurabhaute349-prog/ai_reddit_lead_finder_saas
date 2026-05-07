export const AUTH_ROUTES = {
  signIn: "/auth",
  verify: "/auth/verify",
  callback: "/auth/callback",
} as const

export const DEFAULT_APP_ROUTE = "/dashboard"

export function sanitizeNext(next: string | null | undefined) {
  if (!next) return null
  if (!next.startsWith("/")) return null
  if (next.startsWith("//")) return null
  return next
}

