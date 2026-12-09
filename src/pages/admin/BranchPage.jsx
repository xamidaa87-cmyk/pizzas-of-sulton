import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import AdminHeader from "./AdminHeader.jsx";
import AdminFooter from "./AdminFooter.jsx";
import Img from "../../components/Img.jsx"; // rasm (backenddan)
import { logout, getBranches } from "../../request.js";

// Bitta filialning sahifasi: /admin/branch/:id
export default function BranchPage() {
  const { id } = useParams(); // manzildagi filial id si
  const navigate = useNavigate();
  const [branches, setBranches] = useState([]);

  // Filiallarni backenddan olamiz
  useEffect(() => {
    getBranches()
      .then((d) => Array.isArray(d) && setBranches(d))
      .catch(() => {});
  }, []);

  const handleLogout = () => {
    logout(); // sessiyani tugatamiz
    navigate("/", { replace: true });
  };

  // Shu id dagi filialni topamiz
  const branch = branches.find((b) => String(b.id) === String(id));

  return (
    <div className="min-h-screen min-w-[320px] overflow-x-hidden flex flex-col bg-[#1f0800] text-white font-sans">
      <AdminHeader onLogout={handleLogout} branches={branches} showNav={false} />

      <main className="flex-1 max-w-[1160px] w-full mx-auto px-3 sm:px-6 py-8 sm:py-12">
        <Link to="/admin" className="text-xs text-[#ff8a00] hover:underline">
          ← Admin panelga qaytish
        </Link>

        {!branch ? (
          <p className="mt-6 text-sm text-stone-400">Filial topilmadi.</p>
        ) : (
          <div className="mt-6 rounded-2xl bg-[#270c02] border border-[#3b1507] p-5 sm:p-8 max-w-xl">
            {(branch.image || branch.logo) && (
              <Img src={branch.image || branch.logo} alt={branch.name} className="h-16 sm:h-20 w-auto max-w-full rounded-lg mb-5" />
            )}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#ff8a00] mb-4 break-words">{branch.name}</h1>
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="text-[11px] text-stone-400">Manzil</dt>
                <dd className="break-words">{branch.address || "—"}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-stone-400">Telefon</dt>
                <dd className="break-all">{branch.phone || "—"}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-stone-400">Ish vaqti</dt>
                <dd>{branch.hours || "—"}</dd>
              </div>
            </dl>
          </div>
        )}
      </main>

      <AdminFooter />
    </div>
  );
}
