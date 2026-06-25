import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  const LinkedInIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
  const FacebookIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
  const InstagramIcon = () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
  const TwitterIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    </svg>
  );

  return (
    <footer className="bg-white border-t border-gray-100 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Brand */}
          <div className="w-56 flex-shrink-0">
            <div className="mb-3">
              <span className="text-xl font-bold">
                <span className="text-yellow-500">video</span>
                <span className="text-green-600">belajar</span>
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed mb-2">
              Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!
            </p>
            <p className="text-xs text-gray-500 leading-relaxed">
              Jl. Usman Effendi No. 50 Lowokwaru, Malang
              <br />
              +62-877-7123-1234
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-1 gap-8 flex-wrap">
            <div>
              <p className="text-xs font-semibold text-gray-800 mb-3">
                Kategori
              </p>
              {[
                "Digital & Teknologi",
                "Pemasaran",
                "Manajemen Bisnis",
                "Pengembangan Diri",
                "Desain",
              ].map((item) => (
                <p
                  key={item}
                  className="text-xs text-gray-500 hover:text-gray-800 cursor-pointer mb-2"
                >
                  {item}
                </p>
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-800 mb-3">
                Perusahaan
              </p>
              {[
                "Tentang Kami",
                "FAQ",
                "Kebijakan Privasi",
                "Ketentuan Layanan",
                "Bantuan",
              ].map((item) => (
                <p
                  key={item}
                  className="text-xs text-gray-500 hover:text-gray-800 cursor-pointer mb-2"
                >
                  {item}
                </p>
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-800 mb-3">
                Komunitas
              </p>
              {["Tips Sukses", "Blog"].map((item) => (
                <p
                  key={item}
                  className="text-xs text-gray-500 hover:text-gray-800 cursor-pointer mb-2"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-5 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            @2023 Garobak Sayur All Rights Reserved.
          </p>
          <div className="flex items-center gap-3">
            {[
              [<LinkedInIcon />, "LinkedIn"],
              [<FacebookIcon />, "Facebook"],
              [<InstagramIcon />, "Instagram"],
              [<TwitterIcon />, "Twitter"],
            ].map(([icon, name]) => (
              <button
                key={name}
                aria-label={name}
                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-green-500 hover:border-green-300 transition-colors"
              >
                {icon}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Data dummy pesanan ───────────────────────────────────────────────────────
const allOrders = [
  {
    id: 1,
    invoice: "HEL/VI/10082023",
    time: "10 Juni 2023, 14.17",
    title: "Belajar Microsoft Office dan Google Workspace untuk Pemula",
    price: 300000,
    status: "Berhasil",
    img: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=80&h=80&fit=crop",
  },
  {
    id: 2,
    invoice: "HEL/VI/10082023",
    time: "10 Juni 2023, 14.17",
    title: "Belajar Microsoft Office dan Google Workspace untuk Pemula",
    price: 300000,
    status: "Gagal",
    img: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=80&h=80&fit=crop",
  },
  {
    id: 3,
    invoice: "HEL/VI/10082023",
    time: "10 Juni 2023, 14.17",
    title: "Belajar Microsoft Office dan Google Workspace untuk Pemula",
    price: 300000,
    status: "Belum Bayar",
    img: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=80&h=80&fit=crop",
  },
  {
    id: 4,
    invoice: "HEL/VI/10082023",
    time: "10 Juni 2023, 14.17",
    title: "Belajar Microsoft Office dan Google Workspace untuk Pemula",
    price: 300000,
    status: "Berhasil",
    img: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=80&h=80&fit=crop",
  },
  {
    id: 5,
    invoice: "HEL/VI/10082023",
    time: "10 Juni 2023, 14.17",
    title: "Belajar Microsoft Office dan Google Workspace untuk Pemula",
    price: 300000,
    status: "Berhasil",
    img: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=80&h=80&fit=crop",
  },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const styles = {
    Berhasil: "bg-green-100 text-green-600",
    Gagal: "bg-red-100 text-red-500",
    "Belum Bayar": "bg-yellow-100 text-yellow-600",
    Menunggu: "bg-gray-100 text-gray-500",
  };
  return (
    <span
      className={`text-xs font-semibold px-3 py-1 rounded-full ${styles[status] || "bg-gray-100 text-gray-500"}`}
    >
      {status}
    </span>
  );
}

// ─── Order Card ───────────────────────────────────────────────────────────────
function OrderCard({ order, navigate }) {
  return (
    <div className="border border-gray-200 rounded-xl p-4 mb-3">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>No. Invoice:</span>
          <span className="text-green-600 font-semibold cursor-pointer hover:underline">
            {order.invoice}
          </span>
          <span className="mx-2 text-gray-300">|</span>
          <span>Waktu Pembayaran: {order.time}</span>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {/* Course row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={order.img}
            alt="course"
            className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
          />
          <p className="text-sm text-gray-800 font-medium leading-snug max-w-xs">
            {order.title}
          </p>
        </div>
        <div className="text-right ml-4">
          <p className="text-xs text-gray-400 mb-0.5">Harga</p>
          <p className="text-sm font-semibold text-gray-800">
            Rp {order.price.toLocaleString("id-ID")}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 mt-3 pt-3 flex items-center justify-between">
        <span className="text-sm text-gray-500">Total Pembayaran</span>
        <span className="text-sm font-bold text-green-500">
          Rp {order.price.toLocaleString("id-ID")}
        </span>
      </div>
    </div>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────
function Pagination({ current, total, onChange }) {
  return (
    <div className="flex items-center justify-center gap-1 mt-6">
      <button
        onClick={() => onChange(Math.max(1, current - 1))}
        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:border-gray-300 transition-colors"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      {Array.from({ length: total }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onChange(page)}
          className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-semibold transition-colors
            ${
              page === current
                ? "bg-green-500 text-white border border-green-500"
                : "border border-gray-200 text-gray-500 hover:border-gray-300"
            }`}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => onChange(Math.min(total, current + 1))}
        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:border-gray-300 transition-colors"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
const TABS = ["Semua Pesanan", "Menunggu", "Berhasil", "Gagal"];

export default function PesananSaya() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Semua Pesanan");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  const filtered = allOrders.filter((o) => {
    if (activeTab === "Semua Pesanan") return true;
    if (activeTab === "Menunggu")
      return o.status === "Belum Bayar" || o.status === "Menunggu";
    return o.status === activeTab;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">
        <div className="flex gap-6 items-start">
          {/* ── SIDEBAR ── */}
          <aside className="w-44 flex-shrink-0">
            <h2 className="font-bold text-gray-900 text-base mb-1">
              Daftar Pesanan
            </h2>
            <p className="text-xs text-gray-400 mb-5 leading-relaxed">
              Informasi terperinci mengenai pembelian
            </p>
            <nav className="flex flex-col gap-1">
              <button
                onClick={() => navigate("/profile")}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-500 hover:bg-gray-100 transition-colors text-left"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                Profil Saya
              </button>
              <button
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-500 hover:bg-gray-100 transition-colors text-left"
                onClick={() => navigate("/class")}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M9 21V9" />
                </svg>
                Kelas Saya
              </button>
              <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold bg-yellow-50 text-yellow-600 text-left">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                Pesanan Saya
              </button>
            </nav>
          </aside>

          {/* ── CONTENT ── */}
          <div className="flex-1">
            {/* Tabs + Search + Sort */}
            <div className="flex items-center justify-between mb-4 border-b border-gray-200">
              <div className="flex items-center gap-0">
                {TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => {
                      setActiveTab(tab);
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-3 text-sm font-medium transition-colors relative
                      ${
                        activeTab === tab
                          ? "text-green-600 border-b-2 border-green-500"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                  >
                    {tab}
                  </button>
                ))}
                {/* Search */}
                <button className="px-4 py-3 flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors">
                  <span>Cari Kelas</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </button>
              </div>

              {/* Sort */}
              <div className="flex items-center gap-1.5 text-sm text-gray-600 cursor-pointer select-none mb-1">
                <span className="font-medium">Urutkan</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>

            {/* Order list */}
            <div>
              {filtered.length === 0 ? (
                <div className="text-center py-16 text-gray-400 text-sm">
                  Tidak ada pesanan ditemukan.
                </div>
              ) : (
                filtered.map((order) => (
                  <OrderCard key={order.id} order={order} navigate={navigate} />
                ))
              )}
            </div>

            {/* Pagination */}
            <Pagination
              current={currentPage}
              total={6}
              onChange={setCurrentPage}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
