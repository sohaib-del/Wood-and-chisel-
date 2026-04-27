import React from "react";
import { MapSection } from "@/components/MapSection";
import { shopConfig } from "../../../shop.config";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-16 md:pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h1 className="font-playfair text-5xl md:text-6xl text-[#1C1C1C] mb-4">
          Contact Us
        </h1>
        <p className="font-sans text-xl text-[#6B4F2A] max-w-2xl mx-auto">
          We're here to help you find the perfect piece for your home.
        </p>
      </div>

      <MapSection />

      <div className="max-w-4xl mx-auto px-6 mt-16">
        <div className="bg-[#F5F0E8] rounded-[2rem] p-8 md:p-12 text-center border border-[#C8A96E]/20">
          <h2 className="font-playfair text-3xl text-[#1C1C1C] mb-4">
            Showroom Operating Hours
          </h2>
          <p className="font-sans text-[#1C1C1C]/80 text-lg mb-6">
            Unlike other furniture stores, we understand that inspiration strikes at any time. Our showroom in Rahim Yar Khan is proud to be open:
          </p>
          <div className="inline-block bg-[#1C1C1C] text-white px-8 py-3 rounded-full font-mono text-xl tracking-widest shadow-lg">
            {shopConfig.hours.toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  );
}
