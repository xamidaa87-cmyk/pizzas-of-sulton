import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "./AdminHeader.jsx";
import AdminHero from "./AdminHero.jsx";
import AdminDishes from "./AdminDishes.jsx";
import AdminWorkers from "./AdminWorkers.jsx";
import AdminBranches from "./AdminBranches.jsx";
import AdminFooter from "./AdminFooter.jsx";
import {
  logout,
  isSuperAdmin,
  getProducts,
  addProduct,
  deleteProduct,
  getCategories,
  getWorkers,
  addWorker,
  deleteWorker,
  getBranches,
  addBranch,
  deleteBranch,
} from "../../request.js";

export default function AdminPage() {
  const navigate = useNavigate();
  const superAdmin = isSuperAdmin(); // superadmin — filiallarni boshqaradi, filial admini — ishchilarni
  const [dishes, setDishes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [branches, setBranches] = useState([]);

  // Hamma ro'yxatni backenddan qayta olamiz
  const reload = () => {
    getProducts().then(setDishes).catch(() => {});
    getCategories().then(setCategories).catch(() => {});
    getBranches().then(setBranches).catch(() => {});
    if (!superAdmin) getWorkers().then(setWorkers).catch(() => {}); // ishchilar ro'yxati faqat filial admini uchun
  };

  useEffect(reload, []);

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  // Har bir amal: backendga yuboriladi, muvaffaqiyatli bo'lsa ro'yxat yangilanadi (xato bo'lsa bo'lim ichida ko'rinadi)
  const run = (api) => (arg) => api(arg).then(reload);

  return (
    <div className="min-h-screen min-w-[320px] overflow-x-hidden flex flex-col bg-[#1f0800] text-white font-sans">
      <AdminHeader onLogout={handleLogout} branches={branches} />
      <main className="flex-1">
        <AdminHero dishes={dishes} workers={workers} branches={branches} categories={categories} />
        <AdminDishes dishes={dishes} categories={categories} branches={branches} superAdmin={superAdmin} onAdd={run(addProduct)} onDelete={run(deleteProduct)} />
        <AdminWorkers workers={workers} superAdmin={superAdmin} onAdd={run(addWorker)} onDelete={run(deleteWorker)} />
        <AdminBranches branches={branches} superAdmin={superAdmin} onAdd={run(addBranch)} onDelete={run(deleteBranch)} />
      </main>
      <AdminFooter />
    </div>
  );
}
