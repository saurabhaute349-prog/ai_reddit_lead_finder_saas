import * as React from "react"
import { Suspense } from "react"

import { VerifyClient } from "@/app/auth/verify/verify-client"

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={null}>
      <VerifyClient />
    </Suspense>
  )
}

