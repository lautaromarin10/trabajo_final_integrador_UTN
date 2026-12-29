import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@globals/components/ui/sidebar";
import { AppSidebar } from "@globals/components/AppSidebar";
import Logo from "@globals/components/Logo";
import { Suspense } from "react";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-12 items-center sticky top-0 z-50 gap-2 border-b px-3 md:hidden">
          <SidebarTrigger />
          <Logo />
        </header>
        <Suspense>{children}</Suspense>
      </SidebarInset>
    </SidebarProvider>
  );
}
