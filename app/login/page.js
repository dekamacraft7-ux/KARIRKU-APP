"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap, Lock, Mail, User, BookOpen } from "lucide-react";
import { useStore } from "@/lib/store";

const field = {
  display: "flex", alignItems: "center", gap: 10, height: 50, padding: "0 14px",
  background: "var(--card)", border: "1px solid var(--line)", borderRadius: 14, color: "var(--muted)",
};
const input = { flex: 1, border: 0, outline: 0, background: "none", fontSize: 14, color: "var(--ink)" };
const label = { fontSize: 13, fontWeight: 600, margin: "16px 0 8px", display: "block" };

export default function Login() {
  const { login } = useStore();
  const router = useRouter();
  const [nama, setNama] = useState("");
  const [prodi, setProdi] = useState("");
  const [email, setEmail] = useState("");
  const [sandi, setSandi] = useState("");
  const [error, setError] = useState("");

  const masuk = (e) => {
    e.preventDefault();
    if (!nama.trim()) {
      setError("Nama wajib diisi.");
      return;
    }
    login(nama, prodi);
    router.replace("/");
  };

  return (
    <main className="screen" style={{ paddingBottom: 32 }}>
      <div style={{ textAlign: "center", marginTop: 24 }}>
        <span className="brand-ic" style={{ width: 64, height: 64, borderRadius: 18, margin: "0 auto" }}>
          <GraduationCap size={34} />
        </span>
        <h1 style={{ marginTop: 14, color: "var(--blue-dark)", letterSpacing: 0.5 }}>KARIRKU</h1>
        <p className="sub">Lowongan kerja, magang, dan panduan karier mahasiswa</p>
      </div>

      <form onSubmit={masuk} className="card" style={{ marginTop: 26, padding: 20 }} noValidate>
        <h2>Masuk</h2>
        <p className="muted" style={{ marginTop: 2 }}>Isi namamu untuk mulai mencari lowongan.</p>

        <label style={label} htmlFor="nama">Nama lengkap</label>
        <div style={{ ...field, borderColor: error ? "#d0453b" : "var(--line)" }}>
          <User size={18} />
          <input id="nama" style={input} value={nama} onChange={(e) => { setNama(e.target.value); setError(""); }} placeholder="Contoh: Putu Dewa" autoComplete="name" />
        </div>
        {error && <p style={{ color: "#d0453b", fontSize: 12.5, marginTop: 6 }}>{error}</p>}

        <label style={label} htmlFor="prodi">Program studi</label>
        <div style={field}>
          <BookOpen size={18} />
          <input id="prodi" style={input} value={prodi} onChange={(e) => setProdi(e.target.value)} placeholder="Contoh: Sistem Informasi" />
        </div>

        <label style={label} htmlFor="email">Email</label>
        <div style={field}>
          <Mail size={18} />
          <input id="email" type="email" style={input} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" autoComplete="off" />
        </div>

        <label style={label} htmlFor="sandi">Kata sandi</label>
        <div style={field}>
          <Lock size={18} />
          <input id="sandi" type="password" style={input} value={sandi} onChange={(e) => setSandi(e.target.value)} placeholder="Bebas, tidak diperiksa" autoComplete="off" />
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: 22 }}>Masuk</button>
      </form>

      <p className="muted" style={{ textAlign: "center", marginTop: 16 }}>
        Mode demo: tidak ada akun sungguhan. Email dan kata sandi tidak disimpan.
      </p>
    </main>
  );
}
