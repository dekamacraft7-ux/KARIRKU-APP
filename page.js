"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bookmark } from "lucide-react";
import { ARTIKEL } from "@/lib/data";
import { BackHeader, Tag } from "@/components/ui";

export default function Artikel({ params }) {
  const { slug } = use(params);
  const a = ARTIKEL.find((x) => x.slug === slug);
  if (!a) notFound();

  return (
    <>
      <BackHeader
        title={`Panduan ${a.topik}`}
        fallback="/panduan"
        right={<button className="icon-btn" aria-label="Simpan artikel"><Bookmark size={19} /></button>}
      />
      <main className="screen no-nav" style={{ paddingTop: 8 }}>
        <div className="cover" aria-hidden="true">
          <div style={{ display: "flex", gap: 10 }}>
            <div className="doc"><i /><i /><i style={{ width: "80%" }} /><i style={{ width: "60%" }} /></div>
            <div className="doc" style={{ marginTop: 14 }}><i style={{ display: "none" }} /><i /><i style={{ width: "70%" }} /><i /></div>
          </div>
        </div>
        <div className="tags" style={{ alignItems: "center", marginTop: 14 }}>
          <Tag tone="gray">{a.topik}</Tag>
          <span className="muted">{a.menit} menit baca</span>
        </div>
        <h1 className="art-title">{a.judul}</h1>
        <p className="muted" style={{ fontSize: 13.5, marginTop: 10 }}>{a.pembuka}</p>
        <ol className="steps">
          {a.langkah.map((l) => <li key={l}>{l}</li>)}
        </ol>
        <div className="note">
          <h3>Sebelum mengirim</h3>
          <ul>{a.catatan.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </main>
      <div className="bottom-cta">
        <Link href="/panduan" className="btn btn-outline">Kembali ke daftar panduan</Link>
      </div>
    </>
  );
}
