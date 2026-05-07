import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

import { createSupabaseMiddlewareClient } from "@/lib/supabase/middleware"
import { DEFAULT_APP_ROUTE } from "@/lib/auth/redirects"

const AUTH_REQUIRED_PREFIXES = ["/dashboard", "/onboarding"]
const AUTH_ROUTES_PREFIXES = ["/auth"]

export async function middleware(request: NextRequest) {
  const { supabase, response } = createSupabaseMiddlewareClient(request)

  // Refresh session + read user for routing decisions.
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl

  const needsAuth = AUTH_REQUIRED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))
  if (needsAuth && !user) {
    const url = request.nextUrl.clone()
    url.pathname = "/auth"
    url.searchParams.set("next", pathname)
    return NextResponse.redirect(url)
  }

  const isAuthRoute = AUTH_ROUTES_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))
  if (isAuthRoute && user) {
    const url = request.nextUrl.clone()
    url.pathname = DEFAULT_APP_ROUTE
    return NextResponse.redirect(url)
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - static files
     * - public assets
     * - Next internals
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}

