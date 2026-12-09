import React from "react";
import { Link } from "react-router-dom";

export default function WorkerFooter() {
  return (
    <footer className="bg-[#150500] border-t border-[#3a1205] py-6 text-xs text-stone-400">
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-bold text-[#ff8a00]">pizzashop Worker</span>
        <Link to="/" className="px-3.5 py-1 rounded-full border border-[#5c2610] text-[11px] font-bold text-stone-200">
          Saytga qaytish
        </Link>
      </div>
    </footer>
  );
}
