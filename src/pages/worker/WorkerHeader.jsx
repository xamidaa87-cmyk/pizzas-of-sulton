import React from "react";
import { Link } from "react-router-dom";

// Bo'limlarga o'tish havolalari
const LINKS = [
  { href: "#orders", label: "Buyurtmalar" },
  { href: "#dishes", label: "Taomlar" },
];

export default function WorkerHeader({ onLogout }) {
  return (
    <header className="sticky top-0 z-30 bg-[#1a0600]/95 backdrop-blur border-b border-[#4a1a08]">
      {/* Yuqori qator: logo, (katta ekranda) havolalar va chiqish */}
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            to="/"
            className="text-lg sm:text-2xl font-extrabold bg-gradient-to-r from-[#ff9900] to-[#ff5500] bg-clip-text text-transparent"
          >
            pizzashop
          </Link>
          <span className="px-2 py-0.5 rounded-full bg-[#ff6b00]/15 border border-[#ff6b00]/50 text-[10px] font-bold uppercase text-[#ff9900]">
            Worker
          </span>
        </div>

        <nav className="flex items-center gap-5 text-xs font-medium text-stone-200">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hidden sm:inline hover:text-[#ff7b00]">
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onLogout}
            className="px-3 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-[11px] sm:text-xs font-bold text-white"
          >
            Chiqish
          </button>
        </nav>
      </div>

      {/* Pastki qator: telefonda havolalar */}
      <div className="sm:hidden border-t border-[#331105] px-3 py-2 flex items-center gap-4 overflow-x-auto text-[11px] text-stone-200">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="shrink-0">
            {l.label}
          </a>
        ))}
      </div>
    </header>
  );
}
