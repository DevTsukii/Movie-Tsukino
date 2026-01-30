// src/components/layout/Navbar.jsx
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";

const navlist = [
  { href: "#home", label: "Home" },
  { href: "#popular", label: "Popular" },
  { href: "#trending", label: "Trending" },
];

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-2 bg-background/80 backdrop-blur-md border-b border-border">
      {/* 👆 Added: bg-background/80 backdrop-blur-md border-b */}
      <nav className="container mx-auto px-6 grid grid-cols-3 items-center">
        <a
          href="#"
          className="text-xl font-bold tracking-tight hover:text-primary"
        >
          TSUK
          <span className="text-primary hover:text-white">INO</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {navlist.map((link, idx) => (
              <a
                href={link.href}
                key={idx}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 justify-self-end">
          <form className="hidden md:flex items-center bg-surface/80 backdrop-blur-md border border-border rounded-full px-3 py-1.5 gap-2">
            <input
              type="text"
              placeholder="Search movies..."
              className="bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground w-40 focus:w-56 transition-all duration-300"
            />
            <Search size={18} className="text-muted-foreground" />
          </form>
        </div>

        <div>
          <button
            className="md:hidden p-2 text-foreground cursor-pointer"
            onClick={() => setIsSearchOpen((prev) => !prev)}
          >
            <Search size={24} />
          </button>

          <button
            className="md:hidden p-2 text-foreground cursor-pointer"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {isSearchOpen && (
        <div className="md:hidden px-6 pb-4 animate-fade-in">
          <form className="flex items-center bg-surface/90 backdrop-blur-md border border-border rounded-full px-4 py-2 gap-2">
            <Search size={18} className="text-muted-foreground" />
            <input
              type="text"
              placeholder="Search movies..."
              className="bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground w-full"
            />
          </form>
        </div>
      )}

      {isMobileMenuOpen && (
        <div className="md:hidden glass animate-fade-in">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navlist.map((link, idx) => (
              <a
                href={link.href}
                key={idx}
                className="text-lg text-muted-foreground hover:text-foreground py-2"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
