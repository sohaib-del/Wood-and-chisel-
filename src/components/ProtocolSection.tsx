"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ProtocolSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only apply GSAP pinned stacking on desktop
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".protocol-card");
      
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return; // Don't animate the last card out
        
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          endTrigger: ".protocol-container",
          end: "bottom bottom",
          pin: true,
          pinSpacing: false,
          animation: gsap.to(card, {
            scale: 0.9,
            opacity: 0.4,
            filter: "blur(8px)",
            ease: "none"
          }),
          scrub: true,
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={containerRef} className="protocol-container relative w-full bg-transparent">
      {/* Card 1 */}
      <div className="protocol-card w-[calc(100%-2rem)] min-h-screen sticky top-0 bg-[#F5F0E8] flex flex-col md:flex-row items-center justify-center p-6 md:p-20 overflow-hidden shadow-[inset_0_4px_30px_rgba(28,28,28,0.05)] rounded-[3rem] mx-4 mb-4">
        <div className="flex-1 space-y-6 z-10 max-w-2xl">
          <span className="font-mono text-[#C8A96E] text-2xl md:text-3xl">01</span>
          <h2 className="font-playfair text-5xl md:text-7xl text-[#1C1C1C]">Browse Our Collection</h2>
          <p className="font-sans text-[#1C1C1C]/70 text-lg md:text-xl">
            Explore our full range of beds, sofas, dining sets, wardrobes, office furniture, and home decor — all crafted with premium materials.
          </p>
        </div>
        <div className="flex-1 flex justify-center items-center mt-12 md:mt-0 relative z-0 opacity-20 md:opacity-100">
          <svg viewBox="0 0 100 100" className="w-64 h-64 md:w-96 md:h-96 animate-[spin_20s_linear_infinite]" stroke="#C8A96E" fill="none" strokeWidth="2">
            <circle cx="50" cy="50" r="45" strokeDasharray="4 4" />
            <circle cx="50" cy="50" r="35" />
            <path d="M50 5 L50 95 M5 50 L95 50" opacity="0.5" />
            <polygon points="50,15 55,45 85,50 55,55 50,85 45,55 15,50 45,45" fill="#C8A96E" opacity="0.2" />
          </svg>
        </div>
      </div>

      {/* Card 2 */}
      <div className="protocol-card w-[calc(100%-2rem)] min-h-screen sticky top-0 bg-warm-dark flex flex-col md:flex-row items-center justify-center p-6 md:p-20 overflow-hidden shadow-2xl rounded-[3rem] mx-4 mb-4">
        <div className="flex-1 space-y-6 z-10 max-w-2xl">
          <span className="font-mono text-[#C8A96E] text-2xl md:text-3xl">02</span>
          <h2 className="font-playfair text-5xl md:text-7xl text-white">Inquire via WhatsApp</h2>
          <p className="font-sans text-white/70 text-lg md:text-xl">
            Found something you love? Tap Inquire and our team responds instantly on WhatsApp with pricing and availability.
          </p>
        </div>
        <div className="flex-1 flex justify-center items-center mt-12 md:mt-0 relative z-0 opacity-20 md:opacity-100 h-64 md:h-96 w-full max-w-md">
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-4 p-8">
            {Array.from({ length: 36 }).map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-[#C8A96E]/30 m-auto"></div>
            ))}
          </div>
          <div className="absolute top-0 left-0 w-full h-[2px] bg-[#C8A96E] shadow-[0_0_15px_#C8A96E] animate-[scan_3s_ease-in-out_infinite_alternate]"></div>
          <style>{`
            @keyframes scan {
              0% { top: 10%; opacity: 0.5; }
              50% { opacity: 1; }
              100% { top: 90%; opacity: 0.5; }
            }
          `}</style>
        </div>
      </div>

      {/* Card 3 */}
      <div className="protocol-card w-[calc(100%-2rem)] min-h-screen sticky top-0 bg-[#6B4F2A] flex flex-col md:flex-row items-center justify-center p-6 md:p-20 overflow-hidden shadow-2xl rounded-[3rem] mx-4 mb-4">
        <div className="flex-1 space-y-6 z-10 max-w-2xl">
          <span className="font-mono text-[#F5F0E8] text-2xl md:text-3xl">03</span>
          <h2 className="font-playfair text-5xl md:text-7xl text-white">Visit Our Showroom</h2>
          <p className="font-sans text-[#F5F0E8]/80 text-lg md:text-xl">
            Come experience it in person at Club Road, Rahim Yar Khan. Open 24 hours — we're always here.
          </p>
        </div>
        <div className="flex-1 flex justify-center items-center mt-12 md:mt-0 relative z-0 opacity-20 md:opacity-100">
          <svg viewBox="0 0 200 100" className="w-full max-w-lg" stroke="#F5F0E8" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path 
              d="M 0 50 L 40 50 L 50 20 L 70 90 L 90 10 L 110 70 L 120 50 L 200 50" 
              className="animate-[ekg_2s_linear_infinite]"
              style={{ strokeDasharray: 400, strokeDashoffset: 400 }}
            />
          </svg>
          <style>{`
            @keyframes ekg {
              0% { stroke-dashoffset: 400; }
              100% { stroke-dashoffset: 0; }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
