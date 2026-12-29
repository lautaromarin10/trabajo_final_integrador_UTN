"use client";
import { getLinks } from "@globals/utils/links";
import { useCurrentUser } from "@modules/auth/hooks/useCurrentUser";
import Link from "next/link";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@globals/components/ui/sidebar";
import { Box } from "lucide-react";
import { usePathname } from "next/navigation";

export const SidebarLinks = () => {
  const { data: user } = useCurrentUser();
  const currentPath = usePathname();

  if (!user) return null;
  const links = getLinks(user.role);

  return (
    <SidebarGroup>
      <SidebarMenu>
        {links.map(({ href, label, icon: Icon }) => (
          <SidebarMenuItem key={href}>
            <SidebarMenuButton
              isActive={currentPath === href}
              render={<Link href={href} />}
            >
              {Icon ? <Icon className="w-4 h-4" /> : <Box />}
              <span>{label}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
};
