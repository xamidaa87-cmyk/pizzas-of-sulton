import React, { useState } from "react";
import Img from "../Img.jsx"; // rasm (backenddan)

const SIZES = ["22", "28", "33"];
const MULTS = [0.85, 1, 1.25];

export default function PizzaCard({ pizza, onAdd }) {
  const [sizeIdx, setSizeIdx] = useState(1);
  // Backend narxlari: pizza.prices = { 22: .., 28: .., 33: .. }. Bo'lmasa, asosiy narxdan hisoblaymiz
  const real = pizza.prices?.[SIZES[sizeIdx]];
  const price = Number(real ?? Number(pizza.price || 0) * MULTS[sizeIdx]).toFixed(2);

  return (
    <div className="group h-full rounded-2xl bg-[#270c02] border border-[#3b1507] p-3 sm:p-5 flex flex-col items-center text-center transition duration-300 hover:-translate-y-1 hover:border-[#ff6b00]/60 hover:shadow-lg hover:shadow-[#ff6b00]/10">
      <Img
        src={pizza.image}
        alt={pizza.name}
        fallback={<div className="w-20 h-20 sm:w-32 sm:h-32 rounded-full mb-3 bg-[#3b1507] flex items-center justify-center text-3xl">🍕</div>}
        className="w-20 h-20 sm:w-32 sm:h-32 rounded-full object-cover mb-3 border-2 border-[#ff6b00]/40 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105"
      />
      <h3 className="text-sm sm:text-base font-bold text-white mb-1 break-words">{pizza.name}</h3>
      <p className="text-[11px] text-stone-400 line-clamp-2 mb-3">{pizza.desc}</p>
      <div className="flex items-center justify-center gap-1.5 mb-3">
        {SIZES.map((s, idx) => (
          <button
            key={s}
            type="button"
            onClick={() => setSizeIdx(idx)}
            className={
              "w-6 h-6 sm:w-7 sm:h-7 rounded-full text-[10px] font-bold flex items-center justify-center " +
              (idx === sizeIdx
                ? "bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-white"
                : "border border-[#4d1e0b] text-stone-300")
            }
          >
            {s}
          </button>
        ))}
      </div>
      <div className="w-full flex items-center justify-between text-xs font-bold mb-3 px-1">
        <span>{price}$</span>
        <span className="text-[#ff8a00]">{SIZES[sizeIdx]} cm</span>
      </div>
      <button
        type="button"
        onClick={() => onAdd({ ...pizza, price: Number(price), size: SIZES[sizeIdx] })}
        className="w-full py-2 rounded-full bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-xs font-bold text-white transition hover:brightness-110 active:scale-95"
      >
        Order Now
      </button>
    </div>
  );
}
