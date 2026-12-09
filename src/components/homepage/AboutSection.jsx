import React from "react";
import Reveal from "../Reveal.jsx";
import Img from "../Img.jsx";

export default function AboutSection({ about, group }) {
  return (
    <section id="about" className="py-10 sm:py-16">
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <Reveal from="left" className="lg:col-span-6 order-2 lg:order-1">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">About us</h2>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-md mb-6">
            In just a couple of years, we have opened 6 outlets in different cities and deliver fresh hot pizzas quickly.
          </p>
          <Img
            src={group}
            alt="Our pizzas"
            className="w-full max-w-[420px] h-auto object-contain"
          />
        </Reveal>
        <Reveal from="right" delay={150} className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
          <Img
            src={about}
            alt="About Pizza"
            className="w-full max-w-[300px] sm:max-w-[420px] h-auto object-contain"
          />
        </Reveal>
      </div>
    </section>
  );
}
