import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#180600] border-t border-[#2e0f04] py-8 text-xs text-stone-400">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-xl font-extrabold bg-gradient-to-r from-[#ff9900] to-[#ff5500] bg-clip-text text-transparent">
          pizzashop
        </span>
        <span>+7 (937) 333-55-33</span>
      </div>
    </footer>
  );
}
