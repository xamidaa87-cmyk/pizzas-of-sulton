import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import Hero from "./Hero.jsx";
import MenuSection from "./MenuSection.jsx";
import EventsSection from "./EventsSection.jsx";
import AboutSection from "./AboutSection.jsx";
import { getProducts } from "../../request.js";

export default function HomePage() {
  const { addToCart } = useOutletContext();
  const [items, setItems] = useState([]); // taomlar (backenddan)
  const [status, setStatus] = useState("loading"); // loading | ok | error

  useEffect(() => {
    getProducts()
      .then((d) => { setItems(d); setStatus("ok"); }) // taomlar keldi
      .catch(() => setStatus("error")); // xato bo'lsa menyuda xabar chiqadi
  }, []);

  // Backendda alohida sayt rasmlari yo'q — banner rasmlari taomlar rasmidan olinadi
  const pics = items.map((p) => p.image).filter(Boolean);
  const pic = (i) => pics[i % (pics.length || 1)]; // rasm kam bo'lsa, qaytadan boshlanadi
  const images = { hero: pic(0), event1: pic(1), popular: pic(2), about: pic(3), group: pic(4) };
  [0, 1, 2, 3, 4, 5].forEach((i) => (images["event" + (i + 1)] = pic(i + 1)));

  return (
    <div id="top">
      <Hero hero={images.hero} cook={images.event1} />
      <MenuSection status={status} items={items} onAdd={addToCart} popular={images.popular} />
      <EventsSection images={images} />
      <AboutSection about={images.about} group={images.group} />
    </div>
  );
}
