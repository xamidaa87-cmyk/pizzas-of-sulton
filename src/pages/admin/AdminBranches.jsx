import React, { useState } from "react";
import { Link } from "react-router-dom";

const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl bg-[#1f0800] border border-[#4a1c0a] text-xs text-white outline-none focus:border-[#ff6b00]";

export default function AdminBranches({ branches, superAdmin, onAdd, onDelete }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !address.trim()) return setMsg("Filial nomi va manzilini kiriting.");
    setMsg("Yuborilmoqda...");
    onAdd({ name: name.trim(), address: address.trim(), phone: phone.trim() })
      .then(() => {
        setMsg("Filial qo'shildi.");
        setName(""); setAddress(""); setPhone("");
      })
      .catch((err) => setMsg(err.message)); // backend xabari
  };

  return (
    <section id="branches" className="py-8 sm:py-10">
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-extrabold mb-4">Filiallar</h2>

        {/* Filial yaratish faqat superadmin uchun */}
        {superAdmin && (
          <form onSubmit={handleSubmit} className="rounded-2xl bg-[#270c02] border border-[#3b1507] p-4 sm:p-6 space-y-3 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Filial nomi" className={`sm:col-span-3 ${inputCls}`} />
              <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Manzil" className={`sm:col-span-4 ${inputCls}`} />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Telefon" className={`sm:col-span-3 ${inputCls}`} />
              <button type="submit" className="sm:col-span-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-xs font-bold text-white">
                + Qo'shish
              </button>
            </div>
            {msg && <p className="text-xs text-[#ff9900] break-words">{msg}</p>}
          </form>
        )}

        {branches.length === 0 && <p className="text-xs text-stone-400">Filiallar hali yo'q.</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {branches.map((b) => (
            <div key={b.id} className="flex items-start justify-between gap-2 bg-[#270c02] border border-[#3b1507] p-3 rounded-2xl text-xs">
              <Link to={`/admin/branch/${b.id}`} className="min-w-0">
                <p className="font-bold text-white truncate">{b.name}</p>
                <p className="text-[#ff8a00] break-words">{b.address}</p>
                <p className="text-stone-400 truncate">{b.phone}</p>
              </Link>
              {superAdmin && (
                <button type="button" onClick={() => onDelete(b.id).catch((err) => setMsg(err.message))} className="px-2.5 py-1 rounded-lg bg-[#381004] text-rose-400 font-bold shrink-0">
                  O'chirish
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
