"use client";

import { use, useState } from "react";
import { notFound } from "next/navigation";
import { BadgeCheck, Bookmark, Briefcase, Calendar, CircleCheck, MapPin, Share2 } from "lucide-react";
import { LOWONGAN, tutupPanjang } from "@/lib/data";
import { useStore } from "@/lib/store";
import { BackHeader, Logo, Tag } from "@/components/ui";

export default function Detail({ params }) {
  const { id } = use(params);
  const job = LOWONGAN.find((j) => j.id === id);
  const { isSaved, toggleSimpan, setToast } = useStore();
  const [tab, setTab] = useState("Detail");
  if (!job) notFound();
  const saved = isSaved(job.id);

  const bagikan = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: job.posisi, url });
      else {
        await navigator.clipboard.writeText(url);
        setToast({ teks: "Tautan lowongan disalin", aksi: null, id: Date.now() });
      }
    } catch {}
  };

  return (
    <>
      <BackHeader
        title="Detail Lowongan"
        fallback="/cari"
        right={
          <>
            <button className={`icon-btn ${saved ? "on" : ""}`} onClick={() => toggleSimpan(job.id)} aria-label={saved ? "Batal simpan" : "Simpan"} aria-pressed={saved}>
              <Bookmark size={19} fill={saved ? "currentColor" : "none"} />
            </button>
            <button className="icon-btn" onClick={bagikan} aria-label="Bagikan"><Share2 size={18} /></button>
          </>
        }
      />
      <main className="screen no-nav" style={{ paddingTop: 8 }}>
        <section className="card">
          <div className="company">
            <Logo job={job} size={48} />
            <div>
              <small>{job.perusahaan} <BadgeCheck size={14} className="verified" /></small>
              <h1 style={{ fontSize: 19 }}>{job.posisi}</h1>
            </div>
          </div>
          <div className="meta">
            <span className="muted row-ic"><MapPin size={15} /> {job.lokasi}</span>
            <span className="muted row-ic"><Briefcase size={15} /> {job.jenis} · {job.durasi}</span>
          </div>
          <div className="tags">
            <Tag>{job.jenis}</Tag>
            <Tag>{job.sistem}</Tag>
            <Tag>{job.bidang}</Tag>
          </div>
          <div className="due-box">
            <span className="due-ic"><Calendar size={18} /></span>
            <div>
              <b>{tutupPanjang(job)}</b>
              <span>Batas pendaftaran · sisa {job.tutupDalam} hari</span>
            </div>
          </div>
        </section>

        <div className="seg blue" style={{ marginTop: 14 }} role="tablist">
          {["Detail", "Perusahaan"].map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        {tab === "Detail" ? (
          <>
            <section className="card block">
              <h2>Deskripsi Pekerjaan</h2>
              <p className="muted" style={{ fontSize: 13.5 }}>{job.deskripsi}</p>
            </section>
            <section className="card block">
              <h2>Persyaratan</h2>
              <ul className="checks">
                {job.persyaratan.map((s) => <li key={s}><CircleCheck size={17} /> {s}</li>)}
              </ul>
            </section>
            <section className="card block">
              <h2>Benefit</h2>
              <ul className="checks">
                {job.benefit.map((s) => <li key={s}><CircleCheck size={17} /> {s}</li>)}
              </ul>
            </section>
          </>
        ) : (
          <section className="card block">
            <h2>Tentang {job.perusahaan}</h2>
            <p className="muted" style={{ fontSize: 13.5 }}>{job.tentang}</p>
            <div className="meta"><span className="muted row-ic"><MapPin size={15} /> {job.lokasi}</span></div>
          </section>
        )}
      </main>

      <div className="action-bar">
        <button className={`btn ${saved ? "btn-saved" : "btn-ghost"}`} onClick={() => toggleSimpan(job.id)} aria-pressed={saved}>
          <Bookmark size={18} fill={saved ? "currentColor" : "none"} /> {saved ? "Tersimpan" : "Simpan"}
        </button>
        <button
          className="btn btn-primary"
          onClick={() => setToast({ teks: "Demo: lamaran tidak benar-benar dikirim", aksi: null, id: Date.now() })}
        >
          Lamar Sekarang
        </button>
      </div>
    </>
  );
}
