"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CHECKLIST } from "./data";

const AWAL_DISIMPAN = ["junior-web-developer", "data-analyst-intern"];
const AWAL_CHECKLIST = Object.fromEntries(CHECKLIST.map((c) => [c.id, c.awal]));
const KUNCI = "karirku-v1";

const Ctx = createContext(null);

function baca() {
  try {
    const raw = window.localStorage.getItem(KUNCI);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function StoreProvider({ children }) {
  const [disimpan, setDisimpan] = useState(AWAL_DISIMPAN);
  const [checklist, setChecklist] = useState(AWAL_CHECKLIST);
  const [siap, setSiap] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const data = baca();
    if (data) {
      if (Array.isArray(data.disimpan)) setDisimpan(data.disimpan);
      if (data.checklist) setChecklist({ ...AWAL_CHECKLIST, ...data.checklist });
    }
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

  return (
    <Ctx.Provider value={{ disimpan, isSaved, toggleSimpan, checklist, toggleChecklist, toast, setToast, resetDemo }}>
      {children}
    </Ctx.Provider>
  );
}

export const useStore = () => useContext(Ctx);
