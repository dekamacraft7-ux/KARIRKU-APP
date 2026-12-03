"use client";

import { useState } from "react";
import Link from "next/link";
import { Bookmark, Circle, CircleCheck, ClipboardList, Clock, FileText, Folder } from "lucide-react";
import { ARTIKEL, CHECKLIST, TOPIK } from "@/lib/data";
import { useStore } from "@/lib/store";
import { BottomNav } from "@/components/ui";

const IKON_ARTIKEL = { file: FileText, folder: Folder, clipboard: ClipboardList };

export default function Panduan() {
  const { checklist, toggleChecklist } = useStore();
  const [topik, setTopik] = useState("CV");
  const siap = CHECKLIST.filter((c) => checklist[c.id]).length;
  const artikel = ARTIKEL.filter((a) => a.topik === topik);

  return (
    <>
      <main className="screen">
        <h1>Panduan Karier</h1>
        <p className="sub">Siapkan dirimu sebelum melamar</p>

        <div className="chips">
          {TOPIK.map((t) => (
            <button key={t} className={`chip ${topik === t ? "solid" : ""}`} onClick={() => setTopik(t)} aria-pressed={topik === t}>
              {t}
            </button>
          ))}
        </div>

        <div className="check-card">
          <div>
            <h3>Checklist dokumen lamaran</h3>
            <span style={{ fontSize: 12, opacity: 0.85 }}>{siap} dari {CHECKLIST.length} dokumen siap</span>
            <div className="bar"><i style={{ width: `${(siap / CHECKLIST.length) * 100}%` }} /></div>
          </div>
          <span className="check-ic"><FileText size={22} /></span>
        </div>

        <div className="card check-list">
          {CHECKLIST.map((c) => {
            const on = checklist[c.id];
            return (
              <button key={c.id} className={`check-row ${on ? "done" : ""}`} onClick={() => toggleChecklist(c.id)} aria-pressed={on}>
                {on ? <CircleCheck size={19} /> : <Circle size={19} />}
                {c.label}
                <span className="st">{on ? "Siap" : "Belum"}</span>
              </button>
            );
          })}
        </div>

        <div className="section-head">
          <h2>Artikel {topik}</h2>
          <span className="muted">{artikel.length} artikel</span>
        </div>
        {artikel.map((a) => {
          const Ic = IKON_ARTIKEL[a.ikon];
          return (
            <Link key={a.slug} href={`/panduan/${a.slug}`} className="card art">
              <span className="art-ic" style={{ background: a.warna, color: a.ikonWarna }}><Ic size={22} /></span>
              <div>
                <h3>{a.judul}</h3>
                <span className="muted row-ic"><Clock size={13} /> {a.menit} menit baca</span>
              </div>
              <Bookmark size={18} color="#a3adbb" />
            </Link>
          );
        })}
      </main>
      <BottomNav />
    </>
  );
}
