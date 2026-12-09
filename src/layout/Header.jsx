import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#menu", label: "Menu" },
  { href: "#events", label: "Events" },
  { href: "#about", label: "About us" },
  { href: "#workers", label: "Workers" },
];

export default function Header({ cartCount, onOpenCart }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <header className="animate-slide-down sticky top-0 z-30 bg-[#1f0800]/95 backdrop-blur border-b border-[#331105]">
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        <Link
          to="/"
          className="text-lg sm:text-2xl font-extrabold bg-gradient-to-r from-[#ff9900] to-[#ff5500] bg-clip-text text-transparent"
        >
          pizzashop
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-stone-200">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative py-1 hover:text-[#ff7b00] after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-0 after:bg-[#ff7b00] after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="px-3 sm:px-5 py-1.5 rounded-full bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-[11px] sm:text-xs font-bold text-white"
          >
            Log in
          </button>
          <button
            type="button"
            aria-label="Savatcha"
            onClick={onOpenCart}
            className="relative w-9 h-9 rounded-full border border-[#5c2610] flex items-center justify-center text-[#ff8a00] transition hover:bg-[#ff6b00]/10 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-[18px] h-[18px]"
            >
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" />
            </svg>
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="animate-pop absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#ff6b00] text-white text-[10px] font-bold flex items-center justify-center"
              >
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-8 h-8 rounded-lg border border-[#5c2610] text-[#ff8a00] text-sm"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-[#331105] bg-[#1f0800] px-4 py-3 flex flex-col gap-3 text-sm text-stone-200">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="hover:text-[#ff7b00]">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
