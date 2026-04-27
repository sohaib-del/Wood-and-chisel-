import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { shopConfig } from "../../../../shop.config";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({
    id: p.id,
  }));
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const message = `Hi! I'm interested in ${product.name}. Can you share price and availability?`;
  const whatsappUrl = `https://wa.me/${shopConfig.whatsapp}?text=${encodeURIComponent(message)}`;

  // Find 3 related products
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="pt-32 pb-16 md:pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      {/* Breadcrumb */}
      <nav className="font-sans text-sm text-[#1C1C1C]/60 mb-8">
        <Link href="/" className="hover:text-[#C8A96E]">Home</Link> &gt;{" "}
        <Link href="/catalog" className="hover:text-[#C8A96E]">Catalog</Link> &gt;{" "}
        <Link href={`/catalog?category=${product.category}`} className="hover:text-[#C8A96E] capitalize">{product.category}</Link> &gt;{" "}
        <span className="text-[#1C1C1C]">{product.name}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Left 60%: Image */}
        <div className="w-full lg:w-[60%]">
          <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Right 40%: Info */}
        <div className="w-full lg:w-[40%] flex flex-col">
          <span className="self-start font-sans text-sm bg-[#C8A96E] text-white rounded-full px-4 py-1 capitalize mb-4">
            {product.category}
          </span>
          <h1 className="font-playfair text-4xl text-[#1C1C1C] mb-6">
            {product.name}
          </h1>
          <p className="font-sans text-lg text-[#6B4F2A] mb-8">
            {product.description}
          </p>

          <div className="bg-[#F5F0E8] rounded-2xl p-6 mb-8 font-sans">
            <h3 className="font-medium text-[#1C1C1C] mb-4 uppercase tracking-wider text-sm">Specifications</h3>
            <div className="space-y-3 text-[#1C1C1C]/80">
              <div className="flex justify-between border-b border-[#C8A96E]/20 pb-2">
                <span className="font-medium">Material</span>
                <span className="text-right">{product.specs.material}</span>
              </div>
              <div className="flex justify-between border-b border-[#C8A96E]/20 pb-2">
                <span className="font-medium">Dimensions</span>
                <span className="text-right">{product.specs.dimensions}</span>
              </div>
              <div className="flex justify-between border-b border-[#C8A96E]/20 pb-2">
                <span className="font-medium">Colors</span>
                <span className="text-right">{product.specs.colors}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Finish</span>
                <span className="text-right">{product.specs.finish}</span>
              </div>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full mt-auto bg-[#C8A96E] text-white text-center py-5 rounded-full font-sans text-xl font-medium hover:scale-[1.03] transition-transform duration-300"
          >
            Inquire on WhatsApp
          </a>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-32">
          <h2 className="font-playfair text-3xl text-[#1C1C1C] mb-8">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
