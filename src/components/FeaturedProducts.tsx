import React from "react";
import { products } from "../data/products";
import { ProductCard } from "./ProductCard";

export function FeaturedProducts() {
  // Show 8 products (first 8 from products array)
  const featuredProducts = products.slice(0, 8);

  return (
    <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-playfair text-4xl md:text-5xl text-[#1C1C1C] mb-4">
          Our Featured Pieces
        </h2>
        <p className="font-cormorant italic text-2xl md:text-3xl text-[#6B4F2A]">
          Handcrafted with precision. Built to last generations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
