"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

const IMAGES = [
  "/images/hero (1).jpeg",
  "/images/hero (2).jpeg",
  "/images/hero (3).jpeg",
  "/images/hero (4).jpeg",
];

export function HeroBanner() {
  const [currentImage, setCurrentImage] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-anim", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.3,
      });

      gsap.fromTo(
        ".hero-line",
        { width: 0 },
        { width: 60, duration: 1.5, delay: 1.2, ease: "power2.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[70dvh] md:h-[100dvh] flex flex-col justify-end pb-12 md:pb-20 px-6 md:px-12 overflow-hidden rounded-b-[2rem] md:rounded-b-[3rem]"
    >
      {/* Background Slideshow */}
      {IMAGES.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentImage ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt={`Hero ${index + 1}`}
            fill
            priority={index === 0}
            className="object-cover animate-[kenburns_8s_ease-in-out_infinite_alternate]"
          />
        </div>
      ))}

      {/* Overlay Gradient with Vignette effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/85 to-[#1C1C1C]/30 z-10 shadow-[inset_0_0_150px_rgba(28,28,28,0.9)]"></div>

      {/* Content */}
      <div className="relative z-20 max-w-3xl">
        <h1 className="flex flex-col">
          <span className="hero-anim font-sans font-bold text-4xl md:text-7xl text-white tracking-tight">
            Crafted for Your
          </span>
          <span className="hero-anim font-cormorant italic text-6xl md:text-[120px] text-[#C8A96E] leading-none mt-2 md:mt-0">
            Home.
          </span>
        </h1>
        <p className="hero-anim mt-6 font-sans text-base md:text-lg text-white/70 max-w-lg">
          Premium furniture for every room. Visit our showroom in Rahim Yar Khan.
        </p>
        <div className="hero-line h-[1px] bg-[#C8A96E]/30 mt-6"></div>
        <div className="hero-anim mt-8">
          <Link
            href="/catalog"
            className="inline-block bg-[#C8A96E] text-white px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10">Browse Collection</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
