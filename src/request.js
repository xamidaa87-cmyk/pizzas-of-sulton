const clean = (v) => String(v ?? "").replace(/^["']|["']$/g, "").trim(); // .env dagi qo'shtirnoqlarni olib tashlaydi

const BASE_URL = clean(import.meta.env.VITE_IP_URL || "https://starpizza-api-indol.vercel.app/").replace(/\/+$/, ""); // backend manzili
const ADMIN_LOGIN = clean(import.meta.env.VITE_ADMIN_LOGIN || "admin"); // .env dagi admin
const ADMIN_PASSWORD = clean(import.meta.env.VITE_ADMIN_PASSWORD || "admin123");
const WORKER_LOGIN = clean(import.meta.env.VITE_WORKER_LOGIN || "worker"); // .env dagi worker
const WORKER_PASSWORD = clean(import.meta.env.VITE_WORKER_PASSWORD || "worker123");
const API = `${BASE_URL}/api`; // barcha yo'llar /api bilan boshlanadi (Swagger bo'yicha)

// ---- Sessiya faqat xotirada: sahifa yangilansa yoki URL yozib kirilsa, chiqib ketadi ----
let token = null; // backenddan kelgan JWT token
let user = null; // joriy foydalanuvchi { role, ... }
let forced = false; // true — rol .env bo'yicha berilgan (backend tokeni shu rolga ruxsat bermasligi mumkin)
let currentRole = null; // "admin" | "worker" | "user" | null

export const getRole = () => currentRole;
export const getToken = () => token;
export const getUser = () => user;
export const isSuperAdmin = () => user?.role === "superadmin"; // superadmin hammasini qila oladi

// Rolga mos sahifa manzili
export const homeOf = (role) => (role === "admin" ? "/admin" : role === "worker" ? "/worker" : role === "user" ? "/" : "/login");

export const logout = () => {
  token = null;
  user = null;
  currentRole = null;
  forced = false;
};

// Backend rolini panel rolidan ajratamiz: superadmin va branch_admin -> admin
const panelRole = (role) => (/admin/.test(role) ? "admin" : /worker|courier|ishchi|driver/.test(role) ? "worker" : "user"); // rol nomi katta-kichik harfda yoki boshqacha yozilgan bo'lishi mumkin

// Xato matnini javobdan olamiz (message / error / detail)
const errorText = (body, status) => {
  const m = body?.message || body?.error || body?.detail || body?.msg;
  if (Array.isArray(m)) return m.map((x) => x.msg || x.message || String(x)).join(", "); // ro'yxat bo'lsa birlashtiramiz
  return typeof m === "string" && m ? m : `So'rov xatosi (${status})`;
};

// ---- Promise asosidagi so'rov ----
export function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    const isForm = options.body instanceof FormData; // fayl yuboriladigan so'rov
    const headers = { ...(isForm ? {} : { "Content-Type": "application/json" }), ...(token ? { Authorization: `Bearer ${token}` } : {}) };

    fetch(`${API}${path}`, { ...options, headers })
      .then((res) =>
        res
          .json()
          .catch(() => null) // javob bo'sh bo'lishi mumkin
          .then((body) => {
            // 401 yoki 403 — ruxsat yo'q: sessiyani tozalab, login sahifasiga qaytaramiz
            if (res.status === 401 || res.status === 403) {
              const wasInPanel = /^\/(admin|worker)/.test(window.location.pathname);
              if (wasInPanel && token && !forced) { // faqat haqiqiy sessiya tugaganda (token eskirganda) loginga qaytaramiz
                logout();
                window.location.replace("/login");
              }
              throw new Error(errorText(body, res.status));
            }
            if (!res.ok) throw new Error(errorText(body, res.status));
            return body;
          })
      )
      .then(resolve)
      .catch((err) => reject(err instanceof TypeError ? new Error("Serverga ulanib bo'lmadi") : err)); // tarmoq xatosi
  });
}

const json = (method, body) => ({ method, body: JSON.stringify(body) });

// Javob ro'yxat yoki {data: [...]} ko'rinishida kelishi mumkin — doim massiv qaytaramiz
const toList = (d) => (Array.isArray(d) ? d : Array.isArray(d?.data) ? d.data : Array.isArray(d?.items) ? d.items : Array.isArray(d?.products) ? d.products : Array.isArray(d?.orders) ? d.orders : []);

// Rasm yo'li nisbiy bo'lsa (masalan /uploads/a.png), oldiga backend manzilini qo'shamiz
const fileUrl = (v) => {
  const u = typeof v === "object" ? v?.url || v?.path : v; // {url} ko'rinishida ham kelishi mumkin
  if (!u) return "";
  return /^(https?:|data:|blob:)/.test(u) ? u : `${BASE_URL}${u.startsWith("/") ? "" : "/"}${u}`;
};

const withId = (x) => ({ ...x, id: x.id ?? x._id }); // _id bo'lsa ham id sifatida ishlaydi

// ---- Kirish ----
// Backenddan token olamiz, so'ng rolni aniqlaymiz. Natija: "admin" | "worker" | "user"
export const login = (username, password, asCustomer = false) =>
  request("/auth/login", json("POST", { username: username.trim(), password })).then((data) => {
    const t = data?.token || data?.access_token || data?.accessToken || data?.jwt; // token nomi turlicha bo'lishi mumkin
    if (!t) throw new Error("Server token qaytarmadi");
    token = t;
    const u = data.user || data;
    // Rol javobda bo'lmasa, /auth/me dan olamiz
    return (u?.role ? Promise.resolve(u) : request("/auth/me").then((me) => me.user || me)).then((full) => {
      const role = String(full.role || full.user_role || full.type || "").toLowerCase().replace(/[\s-]/g, "_"); // rolni bir xil ko'rinishga keltiramiz
      user = { ...full, role };
      currentRole = panelRole(role);
      // Backend bu hisobni mijoz (user) deb bilsa, .env dagi admin/worker bo'yicha panelga kiramiz; aks holda kirish rad etiladi
      if (currentRole === "user" && !asCustomer) {
        const u = username.trim();
        if (u === ADMIN_LOGIN && password === ADMIN_PASSWORD) { user = { ...user, role: "superadmin" }; currentRole = "admin"; forced = true; }
        else if (u === WORKER_LOGIN && password === WORKER_PASSWORD) { user = { ...user, role: "worker" }; currentRole = "worker"; forced = true; }
        else throw new Error("Login yoki parol xato!");
      }
      return currentRole;
    });
  }).catch((err) => {
    logout(); // xato bo'lsa sessiya qolmasin
    // Backend hisobi topilmasa, .env dagi admin/worker bilan panelga kiramiz (token bo'lmaydi, backend amallari xabar beradi)
    const u = username.trim();
    if (u === ADMIN_LOGIN && password === ADMIN_PASSWORD) { user = { role: "superadmin" }; currentRole = "admin"; return currentRole; }
    if (u === WORKER_LOGIN && password === WORKER_PASSWORD) { user = { role: "worker" }; currentRole = "worker"; return currentRole; }
    throw err;
  });

// Mijoz sifatida ro'yxatdan o'tish
export const register = (username, password, name) => request("/auth/register", json("POST", { username: username.trim(), password, name: name.trim() }));

// Mijoz kirmagan bo'lsa, buyurtma uchun hisob o'zi ochiladi (mijozga login so'ralmaydi)
const guestLogin = (name) => {
  const rnd = Math.random().toString(36).slice(2, 10); // tasodifiy qism
  const username = `mijoz_${rnd}`;
  const password = `p_${rnd}_${Date.now()}`;
  return register(username, password, name).then(() => login(username, password, true)); // true — mijoz hisobi, panelga emas
};

// Buyurtma berish: kerak bo'lsa avval hisob ochamiz, keyin buyurtmani yuboramiz
export const placeOrder = (order, name) => (token ? Promise.resolve() : guestLogin(name)).then(() => addOrder(order));

// ---- Taomlar (ro'yxat ochiq) ----
// O'lcham narxlari { 22: 5, 28: 7 } yoki [{size: 22, price: 5}] ko'rinishida kelishi mumkin
const toPrices = (p) => {
  const src = p.prices ?? p.sizes ?? p.variants;
  if (Array.isArray(src)) return Object.fromEntries(src.filter((x) => x && (x.size ?? x.name) != null).map((x) => [String(x.size ?? x.name), Number(x.price)]));
  return src && typeof src === "object" ? src : null;
};

const toProduct = (p) => ({
  ...p,
  id: p.id ?? p._id,
  name: p.name || p.title || "",
  prices: toPrices(p), // o'lchamlar bo'yicha narx { 22, 28, 33 }
  price: Number(p.price ?? toPrices(p)?.[28] ?? Object.values(toPrices(p) || {})[0] ?? p.cost ?? 0),
  category: (typeof p.category === "object" ? p.category?.name : p.category) || "Other",
  branch_id: p.branch_id ?? p.branchId ?? p.branch?.id ?? p.branch?._id ?? null, // taom qaysi filialniki
  desc: p.desc || p.description || "",
  image: fileUrl(p.image || p.img || p.imageUrl || p.image_url || p.photo || p.picture || p.thumbnail || p.images?.[0]), // rasm manzili
});
export const getProducts = () => request("/products").then((d) => toList(d).map(toProduct));
export const addProduct = (formData) => request("/products", { method: "POST", body: formData }); // rasm fayli bilan (FormData)
export const deleteProduct = (id) => request(`/products/${id}`, { method: "DELETE" });

// ---- Kategoriyalar va logotip ----
export const getCategories = () => request("/categories").then((d) => toList(d).map(withId));
export const getLogo = () => request("/logo").then((d) => fileUrl(d?.url || d?.logo || d?.image || d));

// ---- Filiallar (ochiq ro'yxat; superadmin uchun /branches/all) ----
const toBranch = (b) => ({ ...withId(b), image: fileUrl(b.logo || b.image || b.logo_url || b.image_url) });
export const getBranches = () => request(isSuperAdmin() ? "/branches/all" : "/branches").then((d) => toList(d).map(toBranch));
export const addBranch = (body) => request("/branches", json("POST", body));
export const deleteBranch = (id) => request(`/branches/${id}`, { method: "DELETE" });

// ---- Ishchilar (filial admini boshqaradi) ----
export const getWorkers = () => request("/branch/workers").then((d) => toList(d).map(withId));
export const addWorker = (body) => request("/branch/workers", json("POST", body));
export const deleteWorker = (id) => request(`/branch/workers/${id}`, { method: "DELETE" });

// ---- Buyurtmalar ----
export const addOrder = (body) => request("/orders", json("POST", body)); // mijoz buyurtma beradi
export const getWorkerOrders = (mine) => request(`/worker/orders${mine ? "?scope=mine" : ""}`).then((d) => toList(d).map(withId)); // mine — o'zimniki, aks holda navbatdagilar
export const acceptOrder = (id) => request(`/worker/orders/${id}/accept`, { method: "POST" }); // buyurtmani olish
export const deliverOrder = (id) => request(`/worker/orders/${id}/deliver`, { method: "POST" }); // yetkazildi
export const releaseOrder = (id) => request(`/worker/orders/${id}/release`, { method: "POST" }); // voz kechish
