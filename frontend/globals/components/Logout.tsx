"use client";
import { logoutUser } from "@modules/auth/services/logout";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { SidebarMenuButton } from "@globals/components/ui/sidebar";

const Logout = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      queryClient.clear();
      router.replace("/auth/signin");
      router.refresh();
    },
  });

  return (
    <SidebarMenuButton onClick={() => mutate()} variant="default">
      <LogOut />
      <span>{isPending ? "Cerrando sesión..." : "Cerrar sesión"}</span>
    </SidebarMenuButton>
  );
};

export default Logout;
