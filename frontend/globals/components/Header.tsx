"use client";
import Logo from "./Logo";

const Header = () => {
  return (
    <header className="bg-transparent sticky top-0 w-screen z-90">
      <div className="container h-20 mx-auto flex items-center justify-between">
        <Logo />
      </div>
    </header>
  );
};

export default Header;
