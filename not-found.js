import Link from "next/link";

export default function NotFound() {
  return (
    <main className="screen" style={{ display: "grid", placeItems: "center", textAlign: "center" }}>
      <div>
        <h1>Halaman tidak ditemukan</h1>
        <p className="sub" style={{ margin: "8px 0 18px" }}>Halaman yang kamu cari tidak ada.</p>
        <Link href="/" className="btn btn-primary">Kembali ke Beranda</Link>
      </div>
    </main>
  );
}
