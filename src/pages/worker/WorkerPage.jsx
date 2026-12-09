import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import WorkerHeader from "./WorkerHeader.jsx";
import WorkerFooter from "./WorkerFooter.jsx";
import Img from "../../components/Img.jsx"; // rasm (backenddan)
import { logout, getProducts, getWorkerOrders, acceptOrder, deliverOrder, releaseOrder } from "../../request.js";

// Buyurtmadagi taom nomi va soni (backend maydon nomlari turlicha bo'lishi mumkin)
const itemName = (it) => it.name || it.product?.name || it.product_name || "Taom";
const itemQty = (it) => it.quantity ?? it.qty ?? 1;

export default function WorkerPage() {
  const navigate = useNavigate();
  const [dishes, setDishes] = useState([]);
  const [orders, setOrders] = useState([]); // buyurtmalar
  const [mine, setMine] = useState(false); // false — navbatdagilar, true — men olganlar
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts().then(setDishes).catch(() => {});
  }, []);

  // Buyurtmalarni olamiz va har 5 soniyada yangilab turamiz
  const load = () =>
    getWorkerOrders(mine)
      .then((d) => { setOrders(d); setError(""); })
      .catch((err) => setError(err.message));

  useEffect(() => {
    load();
    const timer = setInterval(load, 5000);
    return () => clearInterval(timer); // sahifadan chiqilganda to'xtatamiz
  }, [mine]);

  // Tugma bosilganda: so'rov yuboramiz, keyin ro'yxatni yangilaymiz
  const act = (api, id) => api(id).then(load).catch((err) => setError(err.message));

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  const tabCls = (on) => "px-4 py-1.5 rounded-full text-xs font-bold " + (on ? "bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-white" : "bg-[#2b0d03] text-stone-200 border border-[#461808]");

  return (
    <div className="min-h-screen min-w-[320px] overflow-x-hidden flex flex-col bg-[#1f0800] text-white font-sans">
      <WorkerHeader onLogout={handleLogout} />

      <main className="flex-1">
        <section className="py-8 sm:py-12 border-b border-[#2e0f04]">
          <div className="max-w-[1160px] mx-auto px-3 sm:px-6">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#ff8a00] mb-1">Worker Panel</h1>
            <p className="text-xs sm:text-sm text-stone-400">Buyurtmalarni oling va yetkazing.</p>
          </div>
        </section>

        <section id="orders" className="py-8 sm:py-10">
          <div className="max-w-[1160px] mx-auto px-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <h2 className="text-xl sm:text-2xl font-extrabold mr-2">Buyurtmalar</h2>
              <button type="button" onClick={() => setMine(false)} className={tabCls(!mine)}>Navbatda</button>
              <button type="button" onClick={() => setMine(true)} className={tabCls(mine)}>Meniki</button>
              <button type="button" onClick={load} className="px-4 py-1.5 rounded-full text-xs font-bold border border-[#ff6b00] text-[#ff8a00] active:scale-95">Yangilash</button>
            </div>

            {error && <p className="text-xs text-rose-400 mb-3 break-words">{error}</p>}
            {!error && orders.length === 0 && <p className="text-xs text-stone-400">Hozircha buyurtma yo'q.</p>}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {orders.map((o) => (
                <div key={o.id} className="bg-[#270c02] border border-[#3b1507] p-4 rounded-2xl text-xs min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="font-bold text-white text-sm break-words">{o.customer_name || o.name || `Buyurtma #${o.id}`}</p>
                    {o.total != null && <span className="font-extrabold text-[#ff9900] shrink-0">{Number(o.total).toFixed(2)}$</span>}
                  </div>
                  {o.status && <p className="text-[10px] uppercase text-stone-400 mb-1">{o.status}</p>}
                  <p className="text-[#ff8a00] break-words mb-2">{o.address}</p>
                  <ul className="space-y-1 border-t border-[#3b1507] pt-2 mb-3">
                    {(o.items || []).map((it, k) => (
                      <li key={k} className="flex justify-between gap-2 text-stone-200">
                        <span className="truncate">{itemName(it)}{it.size ? ` • ${it.size} cm` : ""}</span>
                        <span className="shrink-0">× {itemQty(it)}</span>
                      </li>
                    ))}
                  </ul>
                  {/* Navbatdagi buyurtma — olish; o'zimniki — yetkazildi yoki voz kechish */}
                  {!mine ? (
                    <button type="button" onClick={() => act(acceptOrder, o.id)} className="w-full py-2 rounded-xl bg-gradient-to-r from-[#ff8a00] to-[#ff5500] font-bold text-white active:scale-95">
                      Olish
                    </button>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      <button type="button" onClick={() => act(deliverOrder, o.id)} className="py-2 rounded-xl bg-gradient-to-r from-[#ff8a00] to-[#ff5500] font-bold text-white active:scale-95">
                        Yetkazildi
                      </button>
                      <button type="button" onClick={() => act(releaseOrder, o.id)} className="py-2 rounded-xl bg-[#381004] text-rose-400 font-bold active:scale-95">
                        Voz kechish
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="dishes" className="py-8 sm:py-10">
          <div className="max-w-[1160px] mx-auto px-3 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-extrabold mb-4">Taomlar</h2>
            {dishes.length === 0 && <p className="text-xs text-stone-400">Taomlar topilmadi.</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {dishes.map((p) => (
                <div key={p.id} className="flex items-center gap-3 bg-[#270c02] border border-[#3b1507] p-3 rounded-2xl text-xs">
                  <Img src={p.image} alt={p.name} fallback={<div className="w-12 h-12 rounded-xl shrink-0 bg-[#3b1507]" />} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                  <div className="min-w-0">
                    <p className="font-bold text-white truncate">{p.name}</p>
                    <p className="text-[#ff8a00] truncate">{p.category} • {Number(p.price).toFixed(2)}$</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <WorkerFooter />
    </div>
  );
}
