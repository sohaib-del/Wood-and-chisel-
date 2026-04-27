"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { shopConfig } from "../../shop.config";
import { usePathname } from "next/navigation";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      // If we are not on the home page, always show the solid navbar
      if (pathname !== "/") {
        setIsScrolled(true);
        return;
      }
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const links = [
    { label: "Home", href: "/" },
    { label: "Catalog", href: "/catalog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-3xl rounded-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#F5F0E8]/80 backdrop-blur-xl border-b border-[#C8A96E]/40 border-t-transparent border-x-transparent text-[#1C1C1C]"
            : "bg-transparent text-white border-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <Link
            href="/"
            className="font-playfair font-bold text-xl hover:-translate-y-[1px] transition-transform"
          >
            Wood <span className="text-[#C8A96E]">&amp;</span> Chisel
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 font-sans tracking-tight text-sm font-medium">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative hover:text-[#C8A96E] transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[1px] after:bg-[#C8A96E] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center justify-center bg-[#C8A96E] text-white px-5 py-2 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-300 overflow-hidden relative group"
            >
              <span className="relative z-10">Visit Showroom</span>
            </Link>

            <button
              className="md:hidden p-1 hover:scale-105 transition-transform"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-[#1C1C1C] text-white flex flex-col transition-transform duration-500 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6">
          <span className="font-playfair font-bold text-xl">Wood <span className="text-[#C8A96E]">&amp;</span> Chisel</span>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 hover:rotate-90 transition-transform duration-300"
            aria-label="Close Menu"
          >
            <X size={28} />
          </button>
        </div>

        <nav className="flex flex-col items-center justify-center flex-1 gap-8 font-sans">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-4xl font-light hover:text-[#C8A96E] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-8 bg-[#C8A96E] text-white px-8 py-4 rounded-full text-lg font-medium"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Visit Showroom
          </Link>
        </nav>
      </div>
    </>
  );
}
