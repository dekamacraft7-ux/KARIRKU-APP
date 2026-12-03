"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Bookmark, Check, ChevronDown, MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { BIDANG, JENIS, LOKASI, LOWONGAN, SISTEM } from "@/lib/data";
import { BottomNav, JobCard } from "@/components/ui";

const KOSONG = { bidang: [], lokasi: "Semua lokasi", jenis: [], sistem: null };

function cocok(job, q, f) {
  const kata = q.trim().toLowerCase();
  if (kata && !`${job.posisi} ${job.perusahaan} ${job.bidang}`.toLowerCase().includes(kata)) return false;
  if (f.bidang.length && !f.bidang.includes(job.bidang)) return false;
  if (f.lokasi !== "Semua lokasi" && job.lokasi !== f.lokasi) return false;
  if (f.jenis.length && !f.jenis.includes(job.jenis)) return false;
  if (f.sistem && job.sistem !== f.sistem) return false;
  return true;
}

const jumlahFilter = (f) =>
  f.bidang.length + f.jenis.length + (f.lokasi !== "Semua lokasi" ? 1 : 0) + (f.sistem ? 1 : 0);

function CariIsi() {
  const params = useSearchParams();
  const inputRef = useRef(null);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState(KOSONG);
  const [urut, setUrut] = useState("Terbaru");
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    const p = params.get("jenis");
    if (p === "Remote") setFilter({ ...KOSONG, sistem: "Remote" });
    else if (p) setFilter({ ...KOSONG, jenis: [p] });
    if (params.get("fokus")) inputRef.current?.focus();
  }, [params]);

  const hasil = useMemo(() => {
    const list = LOWONGAN.filter((j) => cocok(j, q, filter));
    return urut === "Terbaru" ? list : [...list].sort((a, b) => a.tutupDalam - b.tutupDalam);
  }, [q, filter, urut]);

  const n = jumlahFilter(filter);

  return (
    <>
      <main className="screen">
        <div className="page-head">
          <h1>Cari Lowongan</h1>
          <Link href="/disimpan" className="icon-btn" aria-label="Lowongan disimpan"><Bookmark size={19} /></Link>
        </div>

        <label className="search">
          <Search size={19} />
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari posisi atau perusahaan" aria-label="Kata kunci" />
          {q && <button className="clear" onClick={() => setQ("")} aria-label="Hapus kata kunci"><X size={18} /></button>}
        </label>

        <div className="chips">
          <button className="chip solid" onClick={() => setSheet(true)}>
            <SlidersHorizontal size={16} /> Filter{n ? ` (${n})` : ""}
          </button>
          <button className={`chip ${filter.bidang.length ? "picked" : ""}`} onClick={() => setSheet(true)}>
            {filter.bidang.length ? filter.bidang.join(", ") : "Bidang"} <ChevronDown size={15} />
          </button>
          <button className={`chip ${filter.lokasi !== "Semua lokasi" ? "picked" : ""}`} onClick={() => setSheet(true)}>
            {filter.lokasi !== "Semua lokasi" ? filter.lokasi : "Lokasi"} <ChevronDown size={15} />
          </button>
          <button className={`chip ${filter.jenis.length ? "picked" : ""}`} onClick={() => setSheet(true)}>
            {filter.jenis.length ? filter.jenis.join(", ") : "Jenis"} <ChevronDown size={15} />
          </button>
        </div>

        <div className="result-bar">
          <span className="muted">Menampilkan <b>{hasil.length}</b> lowongan</span>
          <button className="link" onClick={() => setUrut(urut === "Terbaru" ? "Segera tutup" : "Terbaru")}>
            {urut} ▾
          </button>
        </div>

        {hasil.map((j) => <JobCard key={j.id} job={j} />)}
        {!hasil.length && (
          <div className="empty">
            Belum ada lowongan yang cocok.
            <br />
            <button className="link" onClick={() => { setFilter(KOSONG); setQ(""); }}>Hapus semua filter</button>
          </div>
        )}
      </main>
      <BottomNav />
      {sheet && (
        <FilterSheet
          awal={filter}
          q={q}
          onClose={() => setSheet(false)}
          onApply={(f) => { setFilter(f); setSheet(false); }}
        />
      )}
    </>
  );
}

function FilterSheet({ awal, q, onClose, onApply }) {
  const [f, setF] = useState(awal);
  const toggle = (key, v) =>
    setF((s) => ({ ...s, [key]: s[key].includes(v) ? s[key].filter((x) => x !== v) : [...s[key], v] }));
  const jumlah = LOWONGAN.filter((j) => cocok(j, q, f)).length;

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  return (
    <>
      <div className="sheet-bg" onClick={onClose} aria-hidden="true" />
      <section className="sheet" role="dialog" aria-modal="true" aria-label="Filter lowongan">
        <div className="grab" />
        <div className="sheet-head">
          <button className="icon-btn" onClick={onClose} aria-label="Tutup filter"><X size={18} /></button>
          <h2>Filter</h2>
          <button className="link" onClick={() => setF(KOSONG)}>Reset</button>
        </div>

        <p className="sheet-label">Bidang</p>
        <div className="wrap">
          {BIDANG.map((b) => {
            const on = f.bidang.includes(b);
            return (
              <button key={b} className={`chip ${on ? "picked" : ""}`} onClick={() => toggle("bidang", b)} aria-pressed={on}>
                {on && <Check size={15} />} {b}
              </button>
            );
          })}
        </div>

        <p className="sheet-label">Lokasi</p>
        <div className="select">
          <MapPin size={18} className="ic-left" />
          <select value={f.lokasi} onChange={(e) => setF({ ...f, lokasi: e.target.value })} aria-label="Lokasi">
            {LOKASI.map((l) => <option key={l}>{l}</option>)}
          </select>
          <ChevronDown size={18} className="ic-right" />
        </div>

        <p className="sheet-label">Jenis pekerjaan</p>
        <div className="wrap">
          {JENIS.map((b) => {
            const on = f.jenis.includes(b);
            return (
              <button key={b} className={`chip ${on ? "picked" : ""}`} onClick={() => toggle("jenis", b)} aria-pressed={on}>
                {on && <Check size={15} />} {b}
              </button>
            );
          })}
        </div>

        <p className="sheet-label">Sistem kerja</p>
        <div className="seg">
          {SISTEM.map((s) => (
            <button key={s} className={f.sistem === s ? "on" : ""} onClick={() => setF({ ...f, sistem: f.sistem === s ? null : s })} aria-pressed={f.sistem === s}>
              {s}
            </button>
          ))}
        </div>

        <button className="btn btn-primary mt" onClick={() => onApply(f)}>
          Terapkan · {jumlah} lowongan
        </button>
      </section>
    </>
  );
}

export default function Cari() {
  return (
    <Suspense>
      <CariIsi />
    </Suspense>
  );
}
