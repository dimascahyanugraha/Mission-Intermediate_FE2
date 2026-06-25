import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  const icons = {
    LinkedIn: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
    Facebook: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
    Instagram: (
      <svg
        width="15"
        height="15"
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
    ),
    Twitter: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </svg>
    ),
  };

  return (
    <footer className="bg-white border-t border-gray-100 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row gap-10">
          <div className="w-52 flex-shrink-0">
            <div className="mb-3">
              <span className="text-xl font-bold">
                <span className="text-yellow-500">video</span>
                <span className="text-green-600">belajar</span>
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed mb-1">
              Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!
            </p>
            <p className="text-xs text-gray-500 leading-relaxed">
              Jl. Usman Effendi No. 50 Lowokwaru, Malang
              <br />
              +62-877-7123-1234
            </p>
          </div>
          <div className="flex flex-1 gap-8 flex-wrap">
            {[
              [
                "Kategori",
                [
                  "Digital & Teknologi",
                  "Pemasaran",
                  "Manajemen Bisnis",
                  "Pengembangan Diri",
                  "Desain",
                ],
              ],
              [
                "Perusahaan",
                [
                  "Tentang Kami",
                  "FAQ",
                  "Kebijakan Privasi",
                  "Ketentuan Layanan",
                  "Bantuan",
                ],
              ],
              ["Komunitas", ["Tips Sukses", "Blog"]],
            ].map(([heading, items]) => (
              <div key={heading}>
                <p className="text-xs font-semibold text-gray-800 mb-3">
                  {heading}
                </p>
                {items.map((item) => (
                  <p
                    key={item}
                    className="text-xs text-gray-500 hover:text-gray-800 cursor-pointer mb-2"
                  >
                    {item}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-5 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            @2023 Garobak Sayur All Rights Reserved.
          </p>
          <div className="flex items-center gap-3">
            {Object.entries(icons).map(([name, icon]) => (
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

// ─── Data dummy kelas ─────────────────────────────────────────────────────────
const kelasData = [
  {
    id: 1,
    modul: 12,
    modulSelesai: 12,
    status: "Selesai",
    title: "Big 4 Auditor Financial Analyst",
    desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di Gojek",
    totalModul: 12,
    menit: 360,
    progress: 100,
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&h=140&fit=crop",
    avatar: "https://i.pravatar.cc/32?img=5",
  },
  {
    id: 2,
    modul: 2,
    modulSelesai: 12,
    status: "Sedang Berjalan",
    title: "Big 4 Auditor Financial Analyst",
    desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di Gojek",
    totalModul: 12,
    menit: 360,
    progress: 28,
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&h=140&fit=crop",
    avatar: "https://i.pravatar.cc/32?img=5",
  },
  {
    id: 3,
    modul: 2,
    modulSelesai: 12,
    status: "Sedang Berjalan",
    title: "Big 4 Auditor Financial Analyst",
    desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di Gojek",
    totalModul: 12,
    menit: 360,
    progress: 28,
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&h=140&fit=crop",
    avatar: "https://i.pravatar.cc/32?img=5",
  },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const styles = {
    Selesai: "bg-green-100 text-green-600",
    "Sedang Berjalan": "bg-orange-100 text-orange-500",
  };
  return (
    <span
      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${styles[status] || "bg-gray-100 text-gray-500"}`}
    >
      {status}
    </span>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────
function ProgressBar({ value }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-gray-500 whitespace-nowrap">
        Progres Kelas:{" "}
        <span className="font-semibold text-gray-700">{value}%</span>
      </span>
      <div className="flex-1 bg-gray-200 rounded-full h-2">
        <div
          className="h-2 rounded-full bg-orange-400 transition-all"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

// ─── Kelas Card ───────────────────────────────────────────────────────────────
function KelasCard({ kelas, navigate }) {
  const isSelesai = kelas.status === "Selesai";

  return (
    <div className="border border-gray-200 rounded-xl p-4 mb-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-gray-500 font-medium">
          {kelas.modul} / {kelas.modulSelesai} Modul Terselesaikan
        </span>
        <StatusBadge status={kelas.status} />
      </div>

      {/* Course info */}
      <div className="flex gap-4 mb-4">
        <img
          src={kelas.img}
          alt={kelas.title}
          className="w-36 h-28 object-cover rounded-lg flex-shrink-0"
        />
        <div className="flex flex-col justify-center">
          <h3 className="font-bold text-sm text-gray-900 mb-1">
            {kelas.title}
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed mb-3">
            {kelas.desc}
          </p>
          {/* Instructor */}
          <div className="flex items-center gap-2 mb-3">
            <img
              src={kelas.avatar}
              alt={kelas.instructor}
              className="w-7 h-7 rounded-full object-cover"
            />
            <div>
              <p className="text-xs font-semibold text-gray-800 leading-none">
                {kelas.instructor}
              </p>
              <p className="text-xs text-gray-400">{kelas.role}</p>
            </div>
          </div>
          {/* Meta */}
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <svg
                width="13"
                height="13"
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
              {kelas.totalModul} Modul
            </span>
            <span className="flex items-center gap-1">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {kelas.menit} Menit
            </span>
          </div>
        </div>
      </div>

      {/* Progress + Actions */}
      <div className="border-t border-gray-100 pt-3 flex items-center justify-between gap-4">
        <div className="flex-1">
          <ProgressBar value={kelas.progress} />
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {isSelesai ? (
            <>
              <button
                onClick={() => navigate("/course/:id/sertifikat")}
                className="border border-green-500 text-green-500 text-xs font-semibold px-4 py-2 rounded-lg hover:bg-green-50 transition-colors"
              >
                Unduh Sertifikat
              </button>
              <button
                onClick={() => navigate("/coursedetail")}
                className="bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Lihat Detail Kelas
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate("/video")}
              className="bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-5 py-2 rounded-lg transition-colors"
            >
              Lanjutkan Pembelajaran
            </button>
          )}
        </div>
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
const TABS = ["Semua Kelas", "Sedang Berjalan", "Selesai"];

export default function Class() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Semua Kelas");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = kelasData.filter((k) => {
    if (activeTab === "Semua Kelas") return true;
    return k.status === activeTab;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">
        <div className="flex gap-6 items-start">
          {/* ── SIDEBAR ── */}
          <aside className="w-44 flex-shrink-0">
            <h2 className="font-bold text-gray-900 text-base mb-1">
              Daftar Kelas
            </h2>
            <p className="text-xs text-gray-400 mb-5 leading-relaxed">
              Akses Materi Belajar dan Mulailah Meningkatkan Pengetahuan Anda!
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
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M9 21V9" />
                </svg>
                Kelas Saya
              </button>
              <button
                onClick={() => navigate("/order")}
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
            {/* Tabs + Search */}
            <div className="flex items-center justify-between mb-4 border-b border-gray-200">
              <div className="flex items-center">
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
                          ? "text-red-500 border-b-2 border-red-500"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors mb-1 pr-1">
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

            {/* Kelas list */}
            <div>
              {filtered.length === 0 ? (
                <div className="text-center py-16 text-gray-400 text-sm">
                  Tidak ada kelas ditemukan.
                </div>
              ) : (
                filtered.map((kelas) => (
                  <KelasCard key={kelas.id} kelas={kelas} navigate={navigate} />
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
