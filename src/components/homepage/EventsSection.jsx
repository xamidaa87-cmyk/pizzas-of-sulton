import React from "react";
import Img from "../Img.jsx"; // rasm (backenddan)

const TITLES = [
  "HOW WE COOKING",
  "TWO PIZZA FOR 1 PRICE",
  "FREE COFFEE FOR 3 PIZZA",
  "FAMILY DINNER",
  "FRESH CHEESE PULL",
  "PIZZA WITH FRIENDS",
];

export default function EventsSection({ images = {} }) { // images: { event1..event6 }
  return (
    <section id="events" className="py-10 sm:py-14">
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-6">Events</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {TITLES.map((title, idx) => (
            <div key={title} className="relative h-40 rounded-2xl overflow-hidden border border-[#3a1507] bg-[#270c02]">
              <Img
                src={images["event" + (idx + 1)]}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover brightness-75"
              />
              <div className="relative h-full p-4 flex flex-col justify-between">
                <h3 className="text-xs sm:text-sm font-extrabold">{title}</h3>
                <span className="w-fit px-5 py-1.5 rounded-full bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-xs font-bold">
                  More
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
