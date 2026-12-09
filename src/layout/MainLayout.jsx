import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import CartDrawer from "./CartDrawer.jsx";
import Footer from "./Footer.jsx";

export default function MainLayout() {
  // Savat: bir xil pitsa (id + o'lcham) takrorlanmaydi, soni (qty) oshadi
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (item) => {
    const key = `${item.id}-${item.size}`;
    setCart((prev) =>
      prev.some((x) => x.key === key)
        ? prev.map((x) => (x.key === key ? { ...x, qty: x.qty + 1 } : x))
        : [...prev, { ...item, key, qty: 1 }]
    );
  };

  const changeQty = (key, diff) =>
    setCart((prev) =>
      prev
        .map((x) => (x.key === key ? { ...x, qty: x.qty + diff } : x))
        .filter((x) => x.qty > 0)
    );

  const removeItem = (key) => setCart((prev) => prev.filter((x) => x.key !== key));
  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, x) => sum + x.qty, 0);

  return (
    <div className="min-h-screen min-w-[320px] overflow-x-hidden flex flex-col bg-[#1f0800] text-white font-sans">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      <main className="flex-1">
        <Outlet context={{ addToCart }} />
      </main>
      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onChangeQty={changeQty}
        onRemove={removeItem}
        onClear={clearCart}
      />
    </div>
  );
}
