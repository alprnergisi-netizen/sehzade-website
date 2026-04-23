"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      // Only hide after scrolling past the hero a bit
      if (currentY < 80) {
        setHidden(false);
      } else {
        setHidden(currentY > lastY);
      }
      lastY = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/70 to-transparent transition-transform duration-300",
        hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
      )}
      role="banner"
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-28 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center"
          aria-label="Şehzade Kebab & Bakehouse — Home"
        >
          <Image
            src="/logo.png"
            alt="Şehzade Kebab & Bakehouse"
            width={100}
            height={100}
            className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 object-cover rounded-full"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "text-base font-semibold transition-colors duration-200 relative drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]",
                  "after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:bg-gold after:transition-all after:duration-200",
                  pathname === link.href ? "after:w-full text-gold" : "after:w-0 hover:after:w-full text-white hover:text-gold"
                )}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/order"
              className="px-5 py-2 rounded-full text-sm font-semibold bg-gold text-dark hover:bg-gold-light transition-all duration-200 shadow-sm hover:shadow-md"
              aria-current={pathname === "/order" ? "page" : undefined}
            >
              Order Now
            </Link>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-3 rounded-md text-white hover:bg-white/10 transition-colors"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
          "bg-black/85 backdrop-blur-sm border-t border-white/10",
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
        aria-hidden={!mobileOpen}
      >
        <ul className="px-4 py-4 flex flex-col gap-2" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "block px-4 py-3 min-h-12 rounded-lg text-sm font-medium transition-colors flex items-center",
                  pathname === link.href
                    ? "text-gold font-semibold"
                    : "text-white hover:text-gold"
                )}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/order"
              className="block px-4 py-3 rounded-lg text-sm font-semibold bg-gold text-dark text-center hover:bg-gold-light transition-colors"
              aria-current={pathname === "/order" ? "page" : undefined}
            >
              Order Now
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
