import { redirect } from "next/navigation"

import { createServerSupabaseClient } from "@/lib/supabase/server"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardTopbar } from "@/components/dashboard/topbar"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Middleware should already protect this, but keep a server-side guard too.
  if (!user) redirect("/auth")

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <div className="flex">
        <DashboardSidebar />
        <div className="min-w-0 flex-1">
          <DashboardTopbar email={user.email ?? null} />
          <main className="mx-auto w-full max-w-[1400px] px-4 py-6 md:px-6">{children}</main>
        </div>
      </div>
    </div>
  )
}

