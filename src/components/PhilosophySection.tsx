"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 60%",
        onEnter: () => {
          gsap.from(wordsRef.current, {
            y: 30,
            opacity: 0,
            stagger: 0.05,
            ease: "power3.out",
            duration: 0.8,
          });
        },
        once: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el: HTMLSpanElement | null) => {
    if (el && !wordsRef.current.includes(el)) {
      wordsRef.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-warm-dark py-16 md:py-24 px-6 flex items-center justify-center overflow-hidden rounded-[3rem] mx-4 md:mx-12 mb-4"
    >
      <div className="absolute inset-0 z-0 opacity-8 mix-blend-overlay pointer-events-none">
        <Image
          src="/images/wardrobe (1).jpeg"
          alt="Texture"
          fill
          className="object-cover"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        <p className="font-sans text-sm text-white/50 uppercase tracking-widest mb-6">
          <span ref={addToRefs} className="inline-block">MOST</span>{" "}
          <span ref={addToRefs} className="inline-block">FURNITURE</span>{" "}
          <span ref={addToRefs} className="inline-block">STORES</span>{" "}
          <span ref={addToRefs} className="inline-block">FOCUS</span>{" "}
          <span ref={addToRefs} className="inline-block">ON:</span>
        </p>

        <p className="font-sans text-xl text-white/60 mb-12">
          <span ref={addToRefs} className="inline-block">Cheap</span>{" "}
          <span ref={addToRefs} className="inline-block">materials.</span>{" "}
          <span ref={addToRefs} className="inline-block">Fast</span>{" "}
          <span ref={addToRefs} className="inline-block">production.</span>{" "}
          <span ref={addToRefs} className="inline-block">Disposable</span>{" "}
          <span ref={addToRefs} className="inline-block">designs.</span>
        </p>

        <h2 className="font-cormorant italic text-5xl md:text-7xl lg:text-8xl text-white leading-tight tracking-[-0.02em]">
          <span ref={addToRefs} className="inline-block">We</span>{" "}
          <span ref={addToRefs} className="inline-block">focus</span>{" "}
          <span ref={addToRefs} className="inline-block">on</span>{" "}
          <span ref={addToRefs} className="inline-block">craft</span>{" "}
          <span ref={addToRefs} className="inline-block text-[#C8A96E] drop-shadow-[0_0_40px_rgba(200,169,110,0.4)]">that</span>{" "}
          <span ref={addToRefs} className="inline-block text-[#C8A96E] drop-shadow-[0_0_40px_rgba(200,169,110,0.4)]">lasts.</span>
        </h2>
      </div>
    </section>
  );
}
