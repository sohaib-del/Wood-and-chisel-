import React from "react";
import Link from "next/link";
import { shopConfig } from "../../shop.config";

export function Footer() {
  return (
    <footer className="bg-warm-dark text-white rounded-t-[4rem] rounded-b-[1rem] md:rounded-b-[2rem] pt-20 pb-10 px-6 mt-auto mx-2 mb-2 border-t border-[#C8A96E]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Column 1: Brand */}
        <div className="space-y-4">
          <h2 className="font-playfair text-3xl">{shopConfig.name}</h2>
          <p className="font-cormorant italic text-[#C8A96E] text-xl">
            {shopConfig.tagline}
          </p>
          <p className="font-sans text-sm text-white/70">
            Luxury Home Furnishers, Rahim Yar Khan
          </p>
        </div>

        {/* Column 2: Shop */}
        <div className="space-y-4 font-sans">
          <h3 className="text-lg font-medium text-[#C8A96E]">Shop</h3>
          <ul className="space-y-2 text-white/70 text-sm">
            {["beds", "sofas", "dining", "wardrobes", "office", "mirrors"].map((cat) => (
              <li key={cat}>
                <Link
                  href={`/catalog?category=${cat}`}
                  className="hover:text-white hover:-translate-y-[1px] inline-block transition-transform capitalize"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Company */}
        <div className="space-y-4 font-sans">
          <h3 className="text-lg font-medium text-[#C8A96E]">Company</h3>
          <ul className="space-y-2 text-white/70 text-sm">
            <li>
              <Link href="/about" className="hover:text-white hover:-translate-y-[1px] inline-block transition-transform">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/catalog" className="hover:text-white hover:-translate-y-[1px] inline-block transition-transform">
                Catalog
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white hover:-translate-y-[1px] inline-block transition-transform">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div className="space-y-4 font-sans text-sm text-white/70">
          <h3 className="text-lg font-medium text-[#C8A96E]">Contact</h3>
          <p>{shopConfig.phone}</p>
          <p>{shopConfig.address}</p>
          <p>{shopConfig.hours}</p>
          <a
            href={`https://facebook.com/${shopConfig.facebook}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block hover:text-[#C8A96E] hover:-translate-y-[1px] transition-transform mt-2"
            aria-label="Facebook"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-sans text-sm text-white/50 text-center md:text-left">
          © {new Date().getFullYear()} {shopConfig.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-2 font-mono text-xs text-white/50">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]"></span>
          System Operational
        </div>
      </div>
    </footer>
  );
}
