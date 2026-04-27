import React from "react";
import { shopConfig } from "../../shop.config";

export function MapSection() {
  const message = "Hi Wood & Chisel! I'd like to visit your showroom. Are you available?";
  const whatsappUrl = `https://wa.me/${shopConfig.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto mb-4">
      <div className="bg-warm-dark rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl mx-4 md:mx-8">
        {/* Left: Map */}
        <div className="w-full md:w-1/2 h-[400px] md:h-auto min-h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3483.5!2d70.2965!3d28.4202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI1JzEyLjciTiA3MMKwMTcnNDcuNCJF!5e0!3m2!1sen!2spk!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
          ></iframe>
        </div>

        {/* Right: Contact Details */}
        <div className="w-full md:w-1/2 p-12 md:p-16 flex flex-col justify-center space-y-8 bg-transparent text-white">
          <h2 className="font-playfair text-4xl md:text-5xl text-white">
            Find Us
          </h2>

          <div className="space-y-6 font-sans">
            <div>
              <h3 className="text-[#C8A96E] font-medium text-lg mb-1">Address</h3>
              <p className="text-white/80">{shopConfig.address}</p>
            </div>
            
            <div>
              <h3 className="text-[#C8A96E] font-medium text-lg mb-1">Phone</h3>
              <p className="text-white/80">{shopConfig.phone}</p>
            </div>
            
            <div>
              <h3 className="text-[#C8A96E] font-medium text-lg mb-1">Hours</h3>
              <p className="text-white/80">{shopConfig.hours}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C8A96E] text-white px-8 py-4 rounded-full font-sans font-medium text-center hover:scale-105 transition-transform duration-300"
            >
              Message on WhatsApp
            </a>
            <a
              href={`https://facebook.com/${shopConfig.facebook}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 text-white px-8 py-4 rounded-full font-sans font-medium flex items-center justify-center gap-2 hover:bg-white/5 transition-colors duration-300"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
              Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
