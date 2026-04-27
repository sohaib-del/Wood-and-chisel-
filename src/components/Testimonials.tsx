import React from "react";
import { shopConfig } from "../../shop.config";

const REVIEWS = [
  {
    name: "Ahmed R.",
    stars: "★★★★★",
    text: "Absolutely stunning bedroom set. The quality is unmatched in Rahim Yar Khan. Will definitely come back.",
  },
  {
    name: "Fatima K.",
    stars: "★★★★☆",
    text: "Beautiful sofa collection. The staff was very helpful and the showroom is well organized.",
  },
  {
    name: "Usman T.",
    stars: "★★★★★",
    text: "Got my entire dining room furnished here. Exceptional craftsmanship at a fair price.",
  },
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto text-center">
      <div className="flex flex-col items-center mb-16">
        <h2 className="font-playfair text-4xl md:text-5xl text-[#1C1C1C] mb-6">
          What Our Customers Say
        </h2>
        <div className="inline-flex items-center gap-2 bg-[#F5F0E8] border border-[#C8A96E]/30 rounded-full px-6 py-2">
          <span className="text-[#C8A96E] text-lg">⭐</span>
          <span className="font-sans text-[#1C1C1C] font-medium">
            {shopConfig.googleRating} on Google
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {REVIEWS.map((review, i) => (
          <div
            key={i}
            className="bg-white border border-[#C8A96E]/20 p-8 rounded-[2rem] shadow-[0_8px_32px_rgba(28,28,28,0.06)] text-left hover:-translate-y-2 transition-transform duration-300 flex flex-col"
          >
            <div className="text-[#C8A96E] text-2xl tracking-widest mb-6">
              {review.stars}
            </div>
            <p className="font-sans text-[#1C1C1C]/80 text-lg italic mb-8 flex-1">
              "{review.text}"
            </p>
            <div className="font-playfair font-bold text-[#1C1C1C] text-xl">
              — {review.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
