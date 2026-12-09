import React, { useState } from "react";
import PizzaCard from "./PizzaCard.jsx";
import Reveal from "../Reveal.jsx";
import Img from "../Img.jsx";

export default function MenuSection({ items, onAdd, popular, status = "ok" }) {
  const [activeCat, setActiveCat] = useState("Show All");

  const CATS = ["Show All", ...new Set(items.map((p) => p.category))]; // kategoriyalar taomlardan olinadi
  const filtered = items.filter((p) => activeCat === "Show All" || p.category === activeCat);
  const topFour = filtered.slice(0, 4);
  const rest = filtered.slice(4);

  return (
    <section id="menu" className="py-10 sm:py-14">
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-6">Menu</h2>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
          {CATS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={
                "px-3 sm:px-6 py-2 rounded-full text-[11px] sm:text-xs font-bold transition active:scale-95 " +
                (activeCat === cat
                  ? "bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-white"
                  : "bg-[#2b0d03] text-stone-200 border border-[#461808]")
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {status === "loading" && <p className="text-center text-sm text-stone-400">Yuklanmoqda...</p>}
        {status === "error" && <p className="text-center text-sm text-red-400">Menyu yuklanmadi. Backend manzilini (.env) tekshiring.</p>}
        {status === "ok" && filtered.length === 0 && <p className="text-center text-sm text-stone-400">Hozircha taom yo'q.</p>}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {topFour.map((p, i) => (
            <Reveal key={p.id} delay={i * 80} className="h-full">
              <PizzaCard pizza={p} onAdd={onAdd} />
            </Reveal>
          ))}
        </div>

        {rest.length > 0 && (
          <>
            <div className="relative my-8 sm:my-12 h-28 sm:h-40 rounded-2xl overflow-hidden border border-[#3a1507] bg-[#270c02]">
              <Img
                src={popular}
                alt="Most Popular Pizza"
                className="w-full h-full object-cover brightness-50"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-base sm:text-2xl font-extrabold uppercase tracking-wider text-center px-2">
                  MOST POPULAR PIZZA
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {rest.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 80} className="h-full">
                  <PizzaCard pizza={p} onAdd={onAdd} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
