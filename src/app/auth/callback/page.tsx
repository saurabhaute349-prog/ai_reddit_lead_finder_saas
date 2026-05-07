import * as React from "react"
import { Suspense } from "react"

import { CallbackClient } from "@/app/auth/callback/callback-client"

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={null}>
      <CallbackClient />
    </Suspense>
  )
}

