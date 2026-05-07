import {
  BadgeDollarSign,
  Bell,
  KeyRound,
  LayoutDashboard,
  Mail,
  MessageSquareText,
  Settings,
  Users,
} from "lucide-react"

export const DASHBOARD_NAV = [
  { href: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/dashboard/reddit-accounts", label: "Reddit Accounts", Icon: Users },
  { href: "/dashboard/keywords", label: "Keywords", Icon: KeyRound },
  { href: "/dashboard/leads", label: "Leads", Icon: Bell },
  { href: "/dashboard/messages", label: "Messages", Icon: MessageSquareText },
  { href: "/dashboard/campaigns", label: "Campaigns", Icon: Mail },
  { href: "/dashboard/billing", label: "Billing", Icon: BadgeDollarSign },
  { href: "/dashboard/settings", label: "Settings", Icon: Settings },
] as const

