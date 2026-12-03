"use client";

import Link from "next/link";
import { Bell, Briefcase, ChevronRight, Clock, GraduationCap, Laptop, Search } from "lucide-react";
import { KATEGORI, LOWONGAN } from "@/lib/data";
import { namaDepan, useStore } from "@/lib/store";
import { BottomNav, JobCard } from "@/components/ui";

const IKON = { cap: GraduationCap, brief: Briefcase, clock: Clock, laptop: Laptop };

export default function Beranda() {
  const { user } = useStore();
  const rekomendasi = LOWONGAN.filter((j) => j.rekomendasi);
  return (
    <>
      <main className="screen">
        <div className="brand-row">
          <span className="brand">
            <span className="brand-ic"><GraduationCap size={19} /></span>
            KARIRKU
          </span>
          <button className="icon-btn" aria-label="Notifikasi"><Bell size={19} /></button>
        </div>

        <p className="hello">Halo, {namaDepan(user)}!</p>
        <h1 className="hero">Temukan karier <span>impianmu</span></h1>
        <p className="sub">Lowongan kerja dan magang untuk mahasiswa, dalam satu aplikasi.</p>

        <Link href="/cari?fokus=1" className="search">
          <Search size={19} /> Cari posisi atau perusahaan
        </Link>

        <div className="grid2">
          {KATEGORI.map((k) => {
            const Ic = IKON[k.ikon];
            return (
              <Link key={k.id} href={`/cari?jenis=${encodeURIComponent(k.id)}`} className="card cat">
                <div className="cat-top">
                  <span className="cat-ic"><Ic size={19} /></span>
                  <ChevronRight size={18} />
                </div>
                <div>
                  <h3>{k.id}</h3>
                  <span className="muted">{k.jumlah} lowongan</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="section-head">
          <h2>Rekomendasi untukmu</h2>
          <Link href="/cari" className="link">Lihat semua</Link>
        </div>
        {rekomendasi.map((j) => <JobCard key={j.id} job={j} />)}
      </main>
      <BottomNav />
    </>
  );
}
