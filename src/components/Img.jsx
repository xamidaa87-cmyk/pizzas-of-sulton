import React, { useState } from "react";

// Backenddan kelgan rasm. Rasm yo'q yoki yuklanmasa, buzilgan rasm o'rniga fallback (yoki hech narsa) chiqadi
export default function Img({ src, alt = "", className = "", fallback = null }) {
  const [broken, setBroken] = useState(false); // rasm yuklanmadimi

  if (!src || broken) return fallback; // rasm yo'q — fallback
  return <img src={src} alt={alt} onError={() => setBroken(true)} className={className} />;
}
