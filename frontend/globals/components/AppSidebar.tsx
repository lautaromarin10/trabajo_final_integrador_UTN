"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTrigger,
} from "@globals/components/ui/sidebar";
import Logout from "./Logout";
import UserBadge from "./UserBadge";
import { SidebarLinks } from "./SidebarLinks";

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarTrigger />
      </SidebarHeader>
      <SidebarContent>
        <SidebarLinks />
      </SidebarContent>
      <SidebarFooter>
        <UserBadge />
        <Logout />
      </SidebarFooter>
    </Sidebar>
  );
}
