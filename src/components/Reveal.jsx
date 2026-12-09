import React, { useEffect, useRef, useState } from "react";

// Ichidagi narsa ekranga kirganda silliq paydo bo'ladi
// from: "up" (standart) | "left" | "right" | "zoom"
export default function Reveal({ children, delay = 0, from = "up", className = "" }) {
  const ref = useRef(null); // div ni topib olish uchun
  const [visible, setVisible] = useState(false); // false = yashirin, true = paydo bo'lgan

  useEffect(() => {
    // IntersectionObserver — "kuzatuvchi": element ekranga kirdimi yoki yo'qmi, shuni biladi
    const observer = new IntersectionObserver(
      ([entry]) => {
        // entry.isIntersecting — element hozir ekranda ko'rinyaptimi
        if (entry.isIntersecting) {
          setVisible(true); // ko'rindi, demak paydo qilamiz
          observer.disconnect(); // bir marta paydo bo'lsa yetarli, kuzatishni to'xtatamiz
        }
      },
      { threshold: 0.12 } // elementning 12% i ekranga kirganda ishga tushadi
    );

    observer.observe(ref.current); // shu div ni kuzatishni boshlaymiz

    return () => observer.disconnect(); // sahifadan chiqilganda kuzatuvchini o'chiramiz
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }} // kechikish: kartalar birin-ketin chiqishi uchun
      className={`reveal reveal-${from} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
