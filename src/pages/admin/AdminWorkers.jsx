import React, { useState } from "react";

const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl bg-[#1f0800] border border-[#4a1c0a] text-xs text-white outline-none focus:border-[#ff6b00]";

export default function AdminWorkers({ workers, superAdmin, onAdd, onDelete }) {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !username.trim() || !password.trim()) return setMsg("Ism, login va parolni kiriting.");
    setMsg("Yuborilmoqda...");
    onAdd({ name: name.trim(), username: username.trim(), password, phone: phone.trim() })
      .then(() => {
        setMsg("Ishchi qo'shildi.");
        setName(""); setUsername(""); setPassword(""); setPhone("");
      })
      .catch((err) => setMsg(err.message)); // backend xabari
  };

  return (
    <section id="workers" className="py-8 sm:py-10">
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-extrabold mb-4">Ishchilar</h2>

        {/* Ishchilarni backend faqat filial adminiga boshqartiradi */}
        {superAdmin ? (
          <p className="text-xs text-stone-400">Ishchilarni har bir filial admini o'z panelida qo'shadi va boshqaradi.</p>
        ) : (
          <>
            <form onSubmit={handleSubmit} className="rounded-2xl bg-[#270c02] border border-[#3b1507] p-4 sm:p-6 space-y-3 mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ism familiya" className={`sm:col-span-3 ${inputCls}`} />
                <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Login" className={`sm:col-span-2 ${inputCls}`} />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Parol" className={`sm:col-span-2 ${inputCls}`} />
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Telefon" className={`sm:col-span-3 ${inputCls}`} />
                <button type="submit" className="sm:col-span-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-xs font-bold text-white">
                  + Qo'shish
                </button>
              </div>
              {msg && <p className="text-xs text-[#ff9900] break-words">{msg}</p>}
            </form>

            {workers.length === 0 && <p className="text-xs text-stone-400">Ishchilar hali yo'q.</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {workers.map((w) => (
                <div key={w.id} className="flex items-center justify-between gap-2 bg-[#270c02] border border-[#3b1507] p-3 rounded-2xl text-xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff8a00] to-[#ff5500] flex items-center justify-center font-extrabold shrink-0">
                      {(w.name || w.username || "?").trim().charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-white truncate">{w.name || w.username}</p>
                      <p className="text-[#ff8a00] truncate">{w.username}</p>
                      <p className="text-stone-400 truncate">{w.phone}</p>
                    </div>
                  </div>
                  <button type="button" onClick={() => onDelete(w.id).catch((err) => setMsg(err.message))} className="px-2.5 py-1 rounded-lg bg-[#381004] text-rose-400 font-bold shrink-0">
                    O'chirish
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
