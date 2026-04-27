"use client";

import React, { Suspense } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const CATEGORIES = ["All", "Beds", "Sofas", "Dining", "Wardrobes", "Office", "Decor", "Mirrors"];

function CatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const categoryParam = searchParams.get("category");
  const activeCategory = categoryParam ? categoryParam.toLowerCase() : "all";

  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category.toLowerCase() === "all") {
      params.delete("category");
    } else {
      params.set("category", category.toLowerCase());
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const filteredProducts = activeCategory === "all"
    ? products
    : products.filter(p => p.category.toLowerCase() === activeCategory);

  return (
    <div className="pt-32 pb-16 md:pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-16">
        <h1 className="font-playfair text-5xl md:text-6xl text-[#1C1C1C] mb-4">
          Our Collection
        </h1>
        <p className="font-sans text-xl text-[#6B4F2A]">
          Handcrafted furniture for every room
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.toLowerCase();
          return (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-6 py-2 rounded-full font-sans text-sm transition-colors duration-300 ${
                isActive
                  ? "bg-[#C8A96E] text-white"
                  : "bg-[#F5F0E8] text-[#1C1C1C] hover:bg-[#C8A96E]/20"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Product Grid with AnimatePresence */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredProducts.length === 0 && (
        <div className="text-center py-20 font-sans text-[#1C1C1C]/50">
          No products found in this category.
        </div>
      )}
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="pt-32 pb-24 text-center">Loading collection...</div>}>
      <CatalogContent />
    </Suspense>
  );
}
