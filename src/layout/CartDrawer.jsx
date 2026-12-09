import React, { useEffect, useState } from "react";
import { placeOrder } from "../request.js";
import Img from "../components/Img.jsx"; // rasm (backenddan)

const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl bg-[#1f0800] border border-[#4a1c0a] text-sm text-white outline-none focus:border-[#ff6b00]";

export default function CartDrawer({ open, onClose, cart, onChangeQty, onRemove, onClear }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState(""); // telefon raqami
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [sending, setSending] = useState(false);

  const total = cart.reduce((sum, x) => sum + x.price * x.qty, 0);

  // Esc bilan yopish va ochiq vaqtda sahifa aylanmasligi
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      setError("Savat bo'sh. Avval pitsa tanlang.");
      return;
    }
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError("Ism, telefon raqami va manzilni kiriting.");
      return;
    }
    setError("");
    setDone("");
    setSending(true);

    // Savatdagi taomlar bitta filialniki bo'lishi kerak (backend talabi)
    const branchIds = [...new Set(cart.map((x) => x.branch_id).filter((v) => v != null))];
    if (branchIds.length > 1) {
      setSending(false);
      setError("Savatda faqat bitta filial taomlari bo'lishi kerak.");
      return;
    }

    const order = {
      branch_id: branchIds[0], // filial
      customer_name: name.trim(), // mijoz ismi
      phone: phone.trim(), // telefon raqami
      address: address.trim(), // manzil
      items: cart.map((x) => ({ product_id: x.id, size: Number(x.size), quantity: x.qty })), // taomlar
    };

    placeOrder(order, name.trim()) // kirmagan mijoz uchun hisob o'zi ochiladi
      .then(() => {
        setDone("Buyurtmangiz qabul qilindi! Tez orada bog'lanamiz.");
        onClear();
        setName("");
        setPhone("");
        setAddress("");
      })
      .catch((err) => {
        // Server qabul qilmadi: savat va ma'lumotlar saqlanib qoladi, server xabari ko'rsatiladi
        setError(err.message || "Buyurtma yuborilmadi.");
      })
      .finally(() => setSending(false));
  };

  const handleClose = () => {
    setDone("");
    setError("");
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-[visibility] duration-300 ${open ? "visible" : "invisible"}`}
      aria-hidden={!open}
    >
      {/* Orqa fon */}
      <div
        onClick={handleClose}
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Chapdan ochiladigan oyna */}
      <aside
        className={`absolute left-0 top-0 h-full w-full max-w-sm bg-[#1f0800] border-r border-[#4a1c0a] flex flex-col transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 h-16 border-b border-[#331105] shrink-0">
          <h2 className="text-lg font-extrabold text-[#ff8a00]">Buyurtmalarim</h2>
          <button
            type="button"
            aria-label="Yopish"
            onClick={handleClose}
            className="w-8 h-8 rounded-full border border-[#5c2610] text-[#ff8a00] text-sm transition active:scale-95"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {done && (
            <p className="rounded-xl bg-[#ff6b00]/15 border border-[#ff6b00]/50 p-3 text-xs text-[#ffb366]">{done}</p>
          )}

          {cart.length === 0 && !done && (
            <p className="text-center text-sm text-stone-400 py-10">Savat hozircha bo'sh.</p>
          )}

          {cart.map((x) => (
            <div key={x.key} className="flex items-center gap-3 bg-[#270c02] border border-[#3b1507] p-3 rounded-2xl">
              <Img
                src={x.image}
                alt={x.name}
                fallback={<div className="w-14 h-14 rounded-full shrink-0 bg-[#3b1507] flex items-center justify-center">🍕</div>}
                className="w-14 h-14 rounded-full object-cover shrink-0 border border-[#ff6b00]/40"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold truncate">{x.name}</p>
                <p className="text-[11px] text-stone-400">{x.size} cm</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <button
                    type="button"
                    onClick={() => onChangeQty(x.key, -1)}
                    className="w-6 h-6 rounded-full border border-[#4d1e0b] text-sm leading-none active:scale-90"
                  >
                    −
                  </button>
                  <span className="text-xs font-bold w-4 text-center">{x.qty}</span>
                  <button
                    type="button"
                    onClick={() => onChangeQty(x.key, 1)}
                    className="w-6 h-6 rounded-full bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-sm leading-none active:scale-90"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <span className="text-sm font-bold text-[#ff9900]">{(x.price * x.qty).toFixed(2)}$</span>
                <button type="button" onClick={() => onRemove(x.key)} className="text-[11px] text-rose-400">
                  O'chirish
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pastda: ma'lumotlar va qabul qilish */}
        <form onSubmit={handleSubmit} className="shrink-0 border-t border-[#331105] bg-[#1a0600] px-4 py-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-stone-300">Jami:</span>
            <span className="font-extrabold text-[#ff9900]">{total.toFixed(2)}$</span>
          </div>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ism" className={inputCls} />
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Telefon raqami" className={inputCls} />
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Manzil" className={inputCls} />
          {error && <p className="text-xs text-rose-400">{error}</p>}
          <button
            type="submit"
            disabled={sending}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-sm font-bold text-white transition hover:brightness-110 active:scale-95 disabled:opacity-60"
          >
            {sending ? "Yuborilmoqda..." : "Qabul qilish"}
          </button>
        </form>
      </aside>
    </div>
  );
}
