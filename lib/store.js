"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CHECKLIST } from "./data";

const AWAL_DISIMPAN = ["junior-web-developer", "data-analyst-intern"];
const AWAL_CHECKLIST = Object.fromEntries(CHECKLIST.map((c) => [c.id, c.awal]));
const KUNCI = "karirku-v1";
const KUNCI_USER = "karirku-user";

const Ctx = createContext(null);

function baca(kunci) {
  try {
    const raw = window.localStorage.getItem(kunci);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function StoreProvider({ children }) {
  const [disimpan, setDisimpan] = useState(AWAL_DISIMPAN);
  const [checklist, setChecklist] = useState(AWAL_CHECKLIST);
  const [user, setUser] = useState(null);
  const [siap, setSiap] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const data = baca(KUNCI);
    if (data) {
      if (Array.isArray(data.disimpan)) setDisimpan(data.disimpan);
      if (data.checklist) setChecklist({ ...AWAL_CHECKLIST, ...data.checklist });
    }
    const u = baca(KUNCI_USER);
    if (u && u.nama) setUser(u);
    setSiap(true);
  }, []);

  useEffect(() => {
    if (!siap) return;
    try {
      window.localStorage.setItem(KUNCI, JSON.stringify({ disimpan, checklist }));
    } catch {}
  }, [disimpan, checklist, siap]);

  const isSaved = useCallback((id) => disimpan.includes(id), [disimpan]);

  const toggleSimpan = useCallback((id) => {
    setDisimpan((list) => {
      if (list.includes(id)) {
        setToast({ teks: "Lowongan dihapus dari Disimpan", aksi: null, id: Date.now() });
        return list.filter((x) => x !== id);
      }
      setToast({ teks: "Lowongan berhasil disimpan", aksi: "Lihat", id: Date.now() });
      return [id, ...list];
    });
  }, []);

  const toggleChecklist = useCallback((id) => {
    setChecklist((c) => ({ ...c, [id]: !c[id] }));
  }, []);

  const resetDemo = useCallback(() => {
    setDisimpan(AWAL_DISIMPAN);
    setChecklist(AWAL_CHECKLIST);
  }, []);

  // Login demo: tidak ada akun sungguhan, nama hanya disimpan di browser.
  const login = useCallback((nama, prodi) => {
    const u = { nama: nama.trim(), prodi: prodi.trim() || "Mahasiswa" };
    setUser(u);
    try {
      window.localStorage.setItem(KUNCI_USER, JSON.stringify(u));
    } catch {}
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      window.localStorage.removeItem(KUNCI_USER);
    } catch {}
  }, []);

  return (
    <Ctx.Provider
      value={{ disimpan, isSaved, toggleSimpan, checklist, toggleChecklist, toast, setToast, resetDemo, user, login, logout }}
    >
      <Gerbang siap={siap} user={user}>{children}</Gerbang>
    </Ctx.Provider>
  );
}

// Mengarahkan ke /login bila belum "masuk", dan ke Beranda bila sudah.
function Gerbang({ siap, user, children }) {
  const path = usePathname();
  const router = useRouter();
  const diLogin = path === "/login";

  useEffect(() => {
    if (!siap) return;
    if (!user && !diLogin) router.replace("/login");
    if (user && diLogin) router.replace("/");
  }, [siap, user, diLogin, router]);

  if (!siap) return null;
  if (!user && !diLogin) return null;
  if (user && diLogin) return null;
  return children;
}

export const useStore = () => useContext(Ctx);

export function namaDepan(user) {
  return user?.nama ? user.nama.split(/\s+/)[0] : "";
}

export function inisial(user) {
  if (!user?.nama) return "?";
  const kata = user.nama.split(/\s+/).filter(Boolean);
  return (kata[0][0] + (kata[1] ? kata[1][0] : "")).toUpperCase();
}
