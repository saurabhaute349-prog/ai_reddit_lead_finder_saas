"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import { toast } from "sonner"

import { createBrowserSupabaseClient } from "@/lib/supabase/browser"
import { Button } from "@/components/ui/button"

export function LogoutButton() {
  const router = useRouter()
  const [pending, start] = useTransition()

  return (
    <Button
      variant="secondary"
      size="sm"
      disabled={pending}
      onClick={() => {
        start(async () => {
          const supabase = createBrowserSupabaseClient()
          const { error } = await supabase.auth.signOut()
          if (error) {
            toast.error(error.message)
            return
          }
          toast.success("Signed out")
          router.replace("/auth")
          router.refresh()
        })
      }}
      className="gap-2"
    >
      <LogOut className="h-4 w-4" />
      <span>{pending ? "Signing out…" : "Logout"}</span>
    </Button>
  )
}

