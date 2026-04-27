"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { target: 500, suffix: "+", label: "Happy Customers" },
  { target: 24, suffix: "/7", label: "Always Open" },
  { target: 10, suffix: "+", label: "Years of Craft" },
];

export function StatsBar() {
  const sectionRef = useRef<HTMLElement>(null);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        onEnter: () => {
          countersRef.current.forEach((counter, i) => {
            if (!counter) return;
            const target = STATS[i].target;
            gsap.to(counter, {
              innerHTML: target,
              duration: 2,
              ease: "power2.out",
              snap: { innerHTML: 1 },
            });
          });
        },
        once: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el: HTMLSpanElement | null) => {
    if (el && !countersRef.current.includes(el)) {
      countersRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="relative bg-warm-dark py-16 md:py-24 px-6 overflow-hidden rounded-[3rem] mx-4 md:mx-8 mb-4">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 1px, transparent 10px)" }}></div>
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-around items-center gap-0 divide-y md:divide-y-0 md:divide-x divide-white/20">
        {STATS.map((stat, i) => (
          <div key={i} className="text-center flex flex-col items-center w-full md:flex-1 py-8 md:py-0 relative">
            <div className="absolute inset-0 z-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(200,169,110,0.08) 0%, transparent 70%)" }}></div>
            <div className="relative z-10 font-playfair text-7xl text-[#C8A96E] font-bold flex items-center">
              <span ref={addToRefs}>0</span>
              <span>{stat.suffix}</span>
            </div>
            <p className="relative z-10 font-sans text-white/60 text-lg md:text-xl mt-2">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
