"use client"

import * as React from "react"
import {
  LayoutDashboard,
  CreditCard,
  Package,
  Settings,
  Building2,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { useAppAuth } from "@/components/providers/auth-provider"

const navItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Billing",
    url: "/billing",
    icon: CreditCard,
    items: [
      {
        title: "Subscription",
        url: "/billing",
      },
      {
        title: "Invoices",
        url: "/billing#invoices",
      },
      {
        title: "Plans",
        url: "/billing#plans",
      },
    ],
  },
  {
    title: "Products",
    url: "/products",
    icon: Package,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { tenant, subscription } = useAppAuth()

  // Prepare tenant data for TeamSwitcher
  const tenantData = tenant
    ? [
        {
          name: tenant.name,
          logo: Building2,
          plan: subscription?.plan || "Free",
        },
      ]
    : []

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        {tenant && <TeamSwitcher teams={tenantData} />}
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
