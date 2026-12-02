"use client";

import { useCurrentUser } from "@/hooks/auth/useCurrentUser";
import Logo from "./Logo";
import Logout from "./Logout";

const Header = () => {
  const { data: user } = useCurrentUser();
  return (
    <header className="bg-transparent sticky top-0 w-screen z-90">
      <div className="container h-20 mx-auto flex items-center justify-between">
        <Logo />
        {user && (
          <nav aria-label="Sesión">
            <Logout />
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
