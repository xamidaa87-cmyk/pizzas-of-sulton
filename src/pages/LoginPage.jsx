import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { getRole, homeOf, login } from "../request.js";

const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl bg-[#1f0800] border border-[#4a1c0a] text-sm text-white outline-none focus:border-[#ff6b00]";

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const current = getRole();
  if (current) return <Navigate to={homeOf(current)} replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Barcha maydonlarni to'ldiring.");
      return;
    }
    setError("");
    setLoading(true);
    login(username, password) // backenddan token va rolni olamiz
      .then((role) => {
        navigate(homeOf(role), { replace: true }); // rolga mos sahifaga
      })
      .catch((err) => setError(err.message || "Login yoki parol xato!"))
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen min-w-[320px] flex items-center justify-center bg-[#1f0800] text-white px-3 py-10">
      <div className="w-full max-w-sm rounded-2xl bg-[#270c02] border border-[#4a1c0a] p-5 sm:p-7 animate-fade-up">
        <Link
          to="/"
          className="block text-center text-2xl font-extrabold bg-gradient-to-r from-[#ff9900] to-[#ff5500] bg-clip-text text-transparent mb-5"
        >
          pizzashop
        </Link>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-stone-300 mb-1">Login</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Loginni kiriting"
              autoFocus
              autoComplete="username"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs text-stone-300 mb-1">Parol</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parolni kiriting"
              autoComplete="current-password"
              className={inputCls}
            />
          </div>

          {error && <p className="text-xs text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#ff8a00] to-[#ff5500] text-sm font-bold text-white disabled:opacity-60"
          >
            {loading ? "Kuting..." : "Kirish"}
          </button>
          <Link to="/" className="block text-center text-xs text-stone-400 hover:text-white">
            ← Saytga qaytish
          </Link>
        </form>
      </div>
    </div>
  );
}
