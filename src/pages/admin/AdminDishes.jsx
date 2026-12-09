import React, { useState } from "react";
import Img from "../../components/Img.jsx"; // rasm (backenddan)

const SIZES = ["22", "28", "33"]; // pitsa o'lchamlari (sm)
const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl bg-[#1f0800] border border-[#4a1c0a] text-xs text-white outline-none focus:border-[#ff6b00]";

export default function AdminDishes({ dishes, categories, branches, superAdmin, onAdd, onDelete }) {
  const [name, setName] = useState("");
  const [prices, setPrices] = useState({ 22: "", 28: "", 33: "" }); // har bir o'lcham uchun narx (backend talabi)
  const [categoryId, setCategoryId] = useState("");
  const [branchId, setBranchId] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState(null); // rasm fayli
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || SIZES.some((s) => !(Number(prices[s]) > 0))) return setMsg("Taom nomi va 3 ta o'lcham narxini (musbat son) kiriting.");
    // Rasm bor bo'lgani uchun FormData bilan yuboramiz
    const fd = new FormData();
    fd.append("name", name.trim());
    SIZES.forEach((s) => fd.append(`prices[${s}]`, prices[s])); // prices[22], prices[28], prices[33]
    fd.append("description", desc.trim());
    if (categoryId) fd.append("category_id", categoryId);
    if (superAdmin && branchId) fd.append("branch_id", branchId); // filial admini uchun backend o'zi biladi
    if (file) fd.append("image", file);
    setMsg("Yuborilmoqda...");
    onAdd(fd)
      .then(() => {
        setMsg(`"${name.trim()}" qo'shildi.`);
        setName(""); setPrices({ 22: "", 28: "", 33: "" }); setDesc(""); setFile(null);
        e.target.reset(); // fayl tanlashni tozalaydi
      })
      .catch((err) => setMsg(err.message)); // backend xabari
  };

  return (
    <section id="dishes" className="py-8 sm:py-10">
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-extrabold mb-4">Taomlar</h2>

        <form onSubmit={handleSubmit} className="rounded-2xl bg-[#270c02] border border-[#3b1507] p-4 sm:p-6 space-y-3 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Taom nomi" className={inputCls} />
            <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={inputCls}>
              <option value="">Kategoriya</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {superAdmin && (
              <select value={branchId} onChange={(e) => setBranchId(e.target.value)} className={inputCls}>
                <option value="">Filial</option>
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            )}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {SIZES.map((s) => (
              <input key={s} type="number" step="0.01" min="0" value={prices[s]} onChange={(e) => setPrices({ ...prices, [s]: e.target.value })} placeholder={`${s} sm narxi ($)`} className={inputCls} />
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] || null)} className={`sm:col-span-4 ${inputCls}`} />
            <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Tarkibi" className={`sm:col-span-5 ${inputCls}`} />
            <button type="submit" className="sm:col-span-3 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-xs font-bold text-white">
              + Qo'shish
            </button>
          </div>
          {msg && <p className="text-xs text-[#ff9900] break-words">{msg}</p>}
        </form>

        {dishes.length === 0 && <p className="text-xs text-stone-400">Taomlar hali yo'q.</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {dishes.map((p) => (
            <div key={p.id} className="flex items-center justify-between gap-2 bg-[#270c02] border border-[#3b1507] p-3 rounded-2xl text-xs">
              <div className="flex items-center gap-3 min-w-0">
                <Img src={p.image} alt={p.name} fallback={<div className="w-12 h-12 rounded-xl shrink-0 bg-[#3b1507]" />} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                <div className="min-w-0">
                  <p className="font-bold text-white truncate">{p.name}</p>
                  <p className="text-[#ff8a00] truncate">{p.category} • {Number(p.price).toFixed(2)}$</p>
                </div>
              </div>
              <button type="button" onClick={() => onDelete(p.id).catch((err) => setMsg(err.message))} className="px-2.5 py-1 rounded-lg bg-[#381004] text-rose-400 font-bold shrink-0">
                O'chirish
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
