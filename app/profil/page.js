"use client";

import { ChevronRight, FileText, Folder, GraduationCap, LogOut, Settings, Star, User } from "lucide-react";
import { PROFIL } from "@/lib/data";
import { inisial, useStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { BottomNav, Tag } from "@/components/ui";

const MENU = [
  { label: "Data Kandidat", Icon: User },
  { label: "Pendidikan", Icon: GraduationCap },
  { label: "Keterampilan", Icon: Star },
  { label: "Portofolio", Icon: Folder },
  { label: "Pengaturan", Icon: Settings },
];

export default function Profil() {
  const { setToast, resetDemo, user, logout } = useStore();
  const router = useRouter();
  const keluar = () => { logout(); router.replace("/login"); };
  const segera = () => setToast({ teks: "Menu ini belum tersedia di prototype", aksi: null, id: Date.now() });

  return (
    <>
      <main className="screen">
        <div className="page-head">
          <h1>Profil</h1>
          <button className="icon-btn" aria-label="Pengaturan" onClick={segera}><Settings size={19} /></button>
        </div>

        <section className="card" style={{ marginTop: 16 }}>
          <div className="company" style={{ gap: 14 }}>
            <span className="avatar">{inisial(user)}</span>
            <div>
              <h2 style={{ fontSize: 18 }}>{user?.nama}</h2>
              <p className="muted">{user?.prodi}</p>
              <p className="muted">{PROFIL.info}</p>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontSize: 13 }}>
            <span>Kelengkapan profil</span>
            <b style={{ color: "var(--blue)" }}>{PROFIL.kelengkapan}%</b>
          </div>
          <div className="progress"><i style={{ width: `${PROFIL.kelengkapan}%` }} /></div>
        </section>

        <section className="card menu">
          {MENU.map(({ label, Icon }) => (
            <button key={label} className="menu-row" onClick={segera}>
              <span className="mi"><Icon size={18} /></span>
              {label}
              <ChevronRight size={18} className="chev" />
            </button>
          ))}
        </section>

        <div className="section-head">
          <h2>Keterampilan</h2>
          <button className="link" onClick={segera}>Ubah</button>
        </div>
        <div className="tags" style={{ marginTop: 0 }}>
          {PROFIL.keterampilan.map((k) => <Tag key={k}>{k}</Tag>)}
        </div>

        <section className="card menu" style={{ marginTop: 18 }}>
          <button className="menu-row" onClick={() => { resetDemo(); setToast({ teks: "Data demo dikembalikan ke awal", aksi: null, id: Date.now() }); }}>
            <span className="mi"><FileText size={18} /></span>
            Reset data demo
            <ChevronRight size={18} className="chev" />
          </button>
          <button className="menu-row logout" onClick={keluar}>
            <span className="mi"><LogOut size={18} /></span>
            Keluar
          </button>
        </section>
      </main>
      <BottomNav />
    </>
  );
}
