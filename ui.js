"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  Bookmark, BookOpen, Clock, House, MapPin, Search, User, CircleCheck, ChevronLeft,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { tutupSingkat } from "@/lib/data";

export function Tag({ children, tone = "blue" }) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}

export function Logo({ job, size = 40 }) {
  return (
    <span className="logo" style={{ background: job.warna, width: size, height: size, fontSize: size * 0.42 }}>
      {job.inisial}
    </span>
  );
}

export function JobCard({ job }) {
  const { isSaved, toggleSimpan } = useStore();
  const saved = isSaved(job.id);
  return (
    <article className="card job-card">
      <Link href={`/lowongan/${job.id}`} className="job-link" aria-label={`Buka ${job.posisi}`} />
      <div className="job-top">
        <Logo job={job} />
        <div className="job-title">
          <h3>{job.posisi}</h3>
          <p>{job.perusahaan}</p>
        </div>
        <button
          className={`icon-btn plain ${saved ? "on" : ""}`}
          onClick={() => toggleSimpan(job.id)}
          aria-label={saved ? "Batal simpan" : "Simpan lowongan"}
          aria-pressed={saved}
        >
          <Bookmark size={20} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="tags">
        <Tag>{job.jenis}</Tag>
        <Tag>{job.sistem}</Tag>
      </div>
      <div className="job-bottom">
        <span className="muted row-ic"><MapPin size={15} /> {job.lokasi}</span>
        <span className="deadline row-ic"><Clock size={15} /> {tutupSingkat(job)}</span>
      </div>
    </article>
  );
}

const NAV = [
  { href: "/", label: "Beranda", Icon: House },
  { href: "/cari", label: "Cari", Icon: Search },
  { href: "/disimpan", label: "Disimpan", Icon: Bookmark },
  { href: "/panduan", label: "Panduan", Icon: BookOpen },
  { href: "/profil", label: "Profil", Icon: User },
];

export function BottomNav() {
  const path = usePathname();
  const active = (href) => (href === "/" ? path === "/" : path.startsWith(href));
  return (
    <nav className="bottom-nav" aria-label="Menu utama">
      {NAV.map(({ href, label, Icon }) => (
        <Link key={href} href={href} className={`nav-item ${active(href) ? "active" : ""}`} aria-current={active(href) ? "page" : undefined}>
          <Icon size={21} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}

export function BackHeader({ title, right, fallback = "/" }) {
  const router = useRouter();
  const back = () => (window.history.length > 1 ? router.back() : router.push(fallback));
  return (
    <header className="topbar">
      <button className="icon-btn" onClick={back} aria-label="Kembali">
        <ChevronLeft size={20} />
      </button>
      <h1 className="topbar-title">{title}</h1>
      <div className="topbar-right">{right}</div>
    </header>
  );
}

export function Toast() {
  const { toast, setToast } = useStore();
  const router = useRouter();
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast, setToast]);
  if (!toast) return null;
  return (
    <div className="toast" role="status" key={toast.id}>
      <CircleCheck size={20} className="toast-ic" />
      <span>{toast.teks}</span>
      {toast.aksi && (
        <button onClick={() => { setToast(null); router.push("/disimpan"); }}>{toast.aksi}</button>
      )}
    </div>
  );
}
