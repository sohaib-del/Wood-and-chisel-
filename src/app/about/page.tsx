import React from "react";
import Image from "next/image";
import { PhilosophySection } from "@/components/PhilosophySection";
import { Testimonials } from "@/components/Testimonials";

export default function AboutPage() {
  return (
    <div className="pt-32 pb-16 md:pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 mb-24">
        <div className="text-center mb-16">
          <h1 className="font-playfair text-5xl md:text-6xl text-[#1C1C1C] mb-4">
            Our Story
          </h1>
          <p className="font-sans text-xl text-[#6B4F2A] max-w-2xl mx-auto">
            Crafting premium furniture for Rahim Yar Khan and beyond since our inception.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2">
            <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden shadow-xl">
              <Image
                src="/images/wardrobe (3).jpeg"
                alt="Wood & Chisel Craftsmanship"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-6 font-sans text-lg text-[#1C1C1C]/80">
            <h2 className="font-playfair text-3xl md:text-4xl text-[#1C1C1C] mb-6">
              A Legacy of Quality
            </h2>
            <p>
              Wood & Chisel was founded on a simple principle: furniture should not just fill a space, it should define it. Every piece in our showroom is selected and crafted with precision, using only the finest materials available.
            </p>
            <p>
              From solid walnut beds to premium leather sofas, we believe that true luxury lies in the details. We do not mass produce. We do not compromise on quality. We create pieces that are built to last generations.
            </p>
            <p>
              Our showroom on Club Road, Rahim Yar Khan is open 24 hours, welcoming you to experience our craftsmanship firsthand, anytime you desire.
            </p>
          </div>
        </div>
      </div>

      <PhilosophySection />
      
      <div className="mt-24">
        <Testimonials />
      </div>
    </div>
  );
}
