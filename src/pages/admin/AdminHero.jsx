import React from "react";

export default function AdminHero({ dishes, workers, branches, categories }) {
  const stats = [
    { label: "Taomlar", value: dishes.length },
    { label: "Ishchilar", value: workers.length },
    { label: "Filiallar", value: branches.length },
    { label: "Kategoriyalar", value: categories.length },
  ];

  return (
    <section className="py-8 sm:py-12 border-b border-[#2e0f04]">
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#ff8a00] mb-1">Admin Panel</h1>
        <p className="text-xs sm:text-sm text-stone-400 mb-6">Taomlar, ishchilar va filiallarni shu yerdan boshqaring.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 max-w-2xl">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-[#270c02] border border-[#3b1507] p-3 sm:p-4 text-center">
              <p className="text-xl sm:text-3xl font-extrabold text-[#ff9900]">{s.value}</p>
              <p className="text-[10px] sm:text-xs text-stone-300 break-words">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
