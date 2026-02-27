"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  LayoutDashboard,
  ShieldCheck,
  BookCopy,
  FileStack,
  Building2,
  SlidersHorizontal,
  Download
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail
} from "@/components/ui/sidebar";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/policies", label: "Policies", icon: FileText },
  { href: "/sops", label: "SOPs", icon: BookCopy },
  { href: "/templates", label: "Templates", icon: FileStack },
  { href: "/governance", label: "Governance", icon: Building2 },
  { href: "/controls", label: "Controls", icon: SlidersHorizontal },
  { href: "/downloads", label: "Downloads", icon: Download }
];

export function AppSidebar(): React.JSX.Element {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-2">
          <ShieldCheck className="h-5 w-5 text-[#2563eb]" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">MTBH Operations Hub</p>
            <p className="text-muted-foreground truncate text-xs">Enterprise Library</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)} tooltip={item.label}>
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
