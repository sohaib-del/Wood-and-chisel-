import React from "react";
import Image from "next/image";
import Link from "next/link";

const CATEGORIES = [
  { id: "beds", label: "Bedroom", image: "/images/bed (1).jpeg" },
  { id: "sofas", label: "Living Room", image: "/images/sofa (1).jpeg" },
  { id: "dining", label: "Dining Room", image: "/images/dining (1).jpeg" },
  { id: "office", label: "Office", image: "/images/office (1).jpeg" },
  { id: "decor", label: "Home Decor", image: "/images/decor (1).jpeg" },
  { id: "mirrors", label: "Mirrors", image: "/images/mirror (1).jpeg" },
];

export function CategoryGrid() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <h2 className="font-playfair text-4xl md:text-5xl text-center text-[#1C1C1C] mb-12">
        Shop by Room
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((category) => (
          <Link
            key={category.id}
            href={`/catalog?category=${category.id}`}
            className="group relative h-[320px] rounded-[2.5rem] overflow-hidden block border border-[#C8A96E]"
          >
            <Image
              src={category.image}
              alt={category.label}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/70 to-transparent transition-colors duration-700 group-hover:from-[#1C1C1C]/80 z-10"></div>
            <div className="absolute inset-0 z-15 opacity-[0.06] pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }}></div>
            <div className="absolute bottom-0 left-0 p-8 z-20 transition-transform duration-500 group-hover:-translate-y-2">
              <h3 className="font-playfair text-white text-2xl drop-shadow-md inline-block relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[1px] after:bg-[#C8A96E] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-500">
                {category.label}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
