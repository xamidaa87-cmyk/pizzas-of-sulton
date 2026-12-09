import React from "react";
import { Link } from "react-router-dom";
import Img from "../../components/Img.jsx"; // rasm (backenddan)

// Bo'limlarga o'tish havolalari
const LINKS = [
  { href: "#dishes", label: "Taomlar" },
  { href: "#workers", label: "Ishchilar" },
  { href: "#branches", label: "Filiallar" },
];

// branches — filiallar ro'yxati, showNav — bo'lim havolalarini ko'rsatish
export default function AdminHeader({ onLogout, branches = [], showNav = true }) {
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
            Admin
          </span>
        </div>

        <nav className="flex items-center gap-5 text-xs font-medium text-stone-200">
          {showNav &&
            LINKS.map((l) => (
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

      {/* Pastki qator: telefonda havolalar + filial logolari (bosilsa filial sahifasiga o'tadi) */}
      {((showNav) || branches.length > 0) && (
        <div className="border-t border-[#331105]">
          <div className="max-w-[1160px] mx-auto px-3 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto">
            {showNav &&
              LINKS.map((l) => (
                <a key={l.href} href={l.href} className="sm:hidden shrink-0 text-[11px] text-stone-200 pr-1">
                  {l.label}
                </a>
              ))}
            {branches.length > 0 && <span className="text-[10px] text-stone-500 shrink-0 pl-1">|</span>}
            {branches.map((b) => (
              <Link
                key={b.id}
                to={`/admin/branch/${b.id}`}
                title={b.name}
                className="shrink-0 h-9 rounded-lg overflow-hidden border border-[#3b1507] hover:border-[#ff6b00] transition active:scale-95"
              >
                <Img
                  src={b.image || b.logo}
                  alt={b.name}
                  className="h-full w-auto"
                  fallback={<span className="px-3 h-full flex items-center text-xs font-bold">{b.name}</span>}
                />
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
