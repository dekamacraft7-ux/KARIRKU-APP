"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { LOWONGAN, segeraDitutup } from "@/lib/data";
import { useStore } from "@/lib/store";
import { BottomNav, JobCard } from "@/components/ui";

export default function Disimpan() {
  const { disimpan } = useStore();
  const [tab, setTab] = useState("Semua");
  const semua = disimpan.map((id) => LOWONGAN.find((j) => j.id === id)).filter(Boolean);
  const segera = semua.filter(segeraDitutup).sort((a, b) => a.tutupDalam - b.tutupDalam);
  const tampil = tab === "Semua" ? semua : segera;

  return (
    <>
      <main className="screen">
        <h1>Lowongan Disimpan</h1>
        <p className="sub">{semua.length} lowongan yang kamu tandai</p>

        <div className="seg blue" style={{ marginTop: 16 }} role="tablist">
          <button role="tab" aria-selected={tab === "Semua"} className={tab === "Semua" ? "on" : ""} onClick={() => setTab("Semua")}>
            Semua ({semua.length})
          </button>
          <button role="tab" aria-selected={tab === "Segera"} className={tab === "Segera" ? "on" : ""} onClick={() => setTab("Segera")}>
            Segera ditutup ({segera.length})
          </button>
        </div>

        {segera.length > 0 && (
          <div className="alert">
            <span className="due-ic"><Bell size={18} /></span>
            <div>
              <b>{segera.length} lowongan segera ditutup</b>
              <span>{segera[0].posisi} · tutup dalam {segera[0].tutupDalam} hari</span>
            </div>
          </div>
        )}

        <div style={{ marginTop: segera.length ? 0 : 16 }}>
          {tampil.map((j) => <JobCard key={j.id} job={j} />)}
        </div>

        {!tampil.length && (
          <div className="empty">
            {tab === "Semua" ? "Belum ada lowongan yang disimpan." : "Tidak ada lowongan yang segera ditutup."}
            <br />
            <Link href="/cari" className="link">Cari lowongan</Link>
          </div>
        )}
      </main>
      <BottomNav />
    </>
  );
}
