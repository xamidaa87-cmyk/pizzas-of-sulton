import React from "react";
import Img from "../Img.jsx";

export default function Hero({ hero, cook }) {
  return (
    <section className="py-8 sm:py-16">
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 order-2 lg:order-1">
          <h1 style={{ animationDelay: "100ms" }} className="animate-fade-up text-3xl sm:text-5xl font-extrabold leading-tight mb-4">
            The Fastest Pizza ⚡ Delivery
          </h1>
          <p style={{ animationDelay: "250ms" }} className="animate-fade-up text-xs sm:text-sm text-stone-300 max-w-md mb-6 leading-relaxed">
            We will deliver juicy pizza for your family in 30 minutes, if the courier is late - pizza is free!
          </p>
          <div style={{ animationDelay: "400ms" }} className="animate-fade-up flex flex-wrap items-center gap-3 mb-6">
            <a href="#menu" className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-xs font-bold text-white transition hover:scale-105 active:scale-95">
              To order
            </a>
            <a href="#menu" className="px-6 py-2.5 rounded-full border border-[#ff6b00] text-xs font-semibold text-[#ff8a00] transition hover:bg-[#ff6b00]/10 active:scale-95">
              Pizza Menu
            </a>
          </div>
          {cook && (
            <div style={{ animationDelay: "550ms" }} className="animate-fade-up w-40 h-24 rounded-2xl overflow-hidden border border-[#4a1c0a]">
              <Img src={cook} alt="Cooking" className="w-full h-full object-cover" />
            </div>
          )}
        </div>
        <div style={{ animationDelay: "200ms" }} className="animate-fade-up lg:col-span-6 order-1 lg:order-2 flex justify-center">
          <Img
            src={hero}
            alt="Pizza"
            className="w-full max-w-[240px] sm:max-w-[330px] lg:max-w-[360px] h-auto object-contain animate-float"
          />
        </div>
      </div>
    </section>
  );
}
