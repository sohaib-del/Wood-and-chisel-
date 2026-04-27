import React from "react";
import Image from "next/image";
import Link from "next/link";
import { shopConfig } from "../../shop.config";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    category: string;
    image: string;
    description: string;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const message = `Hi! I'm interested in ${product.name} from Wood & Chisel.`;
  const whatsappUrl = `https://wa.me/${shopConfig.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div className="flex flex-col group relative bg-white rounded-[2rem] p-4 border border-[#C8A96E]/15 hover:border-[#C8A96E]/50 shadow-[0_4px_24px_rgba(28,28,28,0.08),_0_1px_4px_rgba(28,28,28,0.04)] hover:-translate-y-1 transition-all duration-300">
      <Link href={`/catalog/${product.id}`} className="block relative w-full aspect-[4/3] rounded-[1.5rem] overflow-hidden mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      
      <div className="flex items-start justify-between gap-2 mb-4">
        <Link href={`/catalog/${product.id}`} className="flex-1">
          <h3 className="font-playfair text-xl text-[#1C1C1C] line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <span className="shrink-0 font-sans text-xs bg-[#F5F0E8] text-[#6B4F2A] rounded-full px-3 py-1 capitalize">
          {product.category}
        </span>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative overflow-hidden w-full mt-auto border border-[#C8A96E] text-[#C8A96E] hover:text-white text-center py-3 rounded-full font-sans font-medium transition-colors duration-300 group/btn"
      >
        <span className="absolute inset-0 bg-[#C8A96E] origin-left scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 ease-out z-0"></span>
        <span className="relative z-10">Inquire on WhatsApp</span>
      </a>
    </div>
  );
}
