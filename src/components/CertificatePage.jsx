import { useNavigate, useParams, Link } from "react-router-dom";

// ─── Bintang rating (read-only, dukung setengah bintang) ─────────────────────
function RatingStars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${
            star <= Math.floor(rating)
              ? "text-yellow-400"
              : star - 0.5 <= rating
                ? "text-yellow-300"
                : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// ─── Ilustrasi kartu sertifikat ────────────────────────────────────────────────
function CertificateIllustration() {
  return (
    <div className="relative w-full max-w-xl aspect-[16/10] bg-white rounded-xl overflow-hidden shadow-sm mx-auto">
      {/* Dekorasi background */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 900 560"
        preserveAspectRatio="none"
      >
        {/* Garis-garis diagonal pojok kanan atas */}
        <g>
          <rect
            x="760"
            width="20"
            height="260"
            fill="#f5a524"
            transform="rotate(35 800 40)"
          />
          <rect
            x="805"
            width="20"
            height="260"
            fill="#15803d"
            transform="rotate(35 845 40)"
          />
          <rect
            x="850"
            width="20"
            height="260"
            fill="#f5a524"
            transform="rotate(35 890 40)"
          />
        </g>
        {/* Lengkungan daun hijau pojok kiri bawah */}
        <path
          d="M0 560 L0 360 C 90 360, 165 410, 185 480 C 205 545, 155 560, 85 560 Z"
          fill="#15803d"
        />
        <path
          d="M0 560 L0 430 C 45 430, 78 465, 88 505 C 98 548, 65 560, 30 560 Z"
          fill="#16a34a"
        />
        {/* Titik-titik kuning */}
        <circle cx="150" cy="370" r="9" fill="#f5a524" />
        <circle cx="70" cy="320" r="5" fill="#f5a524" />
        <circle cx="200" cy="410" r="5" fill="#f5a524" />
      </svg>

      {/* Lencana / seal */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10">
        <svg width="40" height="40" viewBox="0 0 44 44">
          <circle
            cx="22"
            cy="22"
            r="19"
            fill="#166534"
            stroke="#f5a524"
            strokeWidth="2.5"
          />
          <path
            d="M22 11 l4 8 8 1 -6 6 1 8 -7 -4 -7 4 1 -8 -6 -6 8 -1 z"
            fill="#f5a524"
          />
        </svg>
      </div>

      {/* Isi sertifikat */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-8 text-center">
        <p className="text-[11px] font-bold mb-3 tracking-wide">
          <span className="text-gray-900">video</span>
          <span className="text-orange-500">belajar</span>
        </p>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-green-800 leading-tight">
          Certificate
        </h1>
        <h2 className="text-base sm:text-lg font-serif text-gray-900 mb-2">
          of Completion
        </h2>
        <p className="text-[10px] text-gray-400 italic mb-1">
          Proudly presented to
        </p>
        <p
          className="text-xl sm:text-2xl font-semibold text-orange-500 mb-2"
          style={{ fontFamily: "'Brush Script MT', cursive" }}
        >
          Morgan Maxwell
        </p>
        <p className="text-[10px] text-gray-500 mb-3">
          For successfully completing &quot;UI/UX Design&quot;
        </p>
        <p className="text-[9px] text-gray-400 mb-5">
          Given this 29 November, 2021 at 02 Anywhere St, Any City
        </p>

        <div className="flex items-center gap-12 sm:gap-16">
          <div className="text-center">
            <p className="text-[9px] text-gray-400 mb-1">Sincerely yours</p>
            <p className="text-[11px] font-semibold text-gray-800 border-t border-gray-300 pt-1">
              Teddy Yu
            </p>
            <p className="text-[9px] text-gray-400">Creative Producer</p>
          </div>
          <div className="text-center">
            <p className="text-[9px] text-gray-400 mb-1">Sincerely yours</p>
            <p className="text-[11px] font-semibold text-gray-800 border-t border-gray-300 pt-1">
              Olivia Wilson
            </p>
            <p className="text-[9px] text-gray-400">Chief Executive</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Halaman utama ────────────────────────────────────────────────────────────
export default function CertificatePage() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Download sertifikat (file .txt, tinggal ganti fetch ke PDF asli dari server)
  const handleDownloadCertificate = () => {
    const content = `Sertifikat Kelulusan\n\nBig 4 Auditor Financial Analyst\n\nDiberikan kepada: Morgan Maxwell\nUntuk berhasil menyelesaikan "UI/UX Design"`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Sertifikat_Kelulusan.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F2] font-sans flex flex-col">
      {/* ── TOP BAR ──────────────────────────────────────────────────────── */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="text-xl font-bold tracking-tight"
          >
            <span className="text-gray-900">video</span>
            <span className="text-orange-500">belajar</span>
          </button>

          <div className="flex items-center gap-6">
            <button className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Kategori
            </button>
            <button onClick={() => navigate("/profil")}>
              <img
                src="https://i.pravatar.cc/40?img=47"
                alt="avatar"
                className="w-9 h-9 rounded-full object-cover"
              />
            </button>
          </div>
        </div>
      </header>

      {/* ── BREADCRUMB ───────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto w-full px-6 pt-6 text-sm text-gray-500 flex items-center gap-1.5">
        <Link to="/" className="hover:text-gray-700 transition-colors">
          Beranda
        </Link>
        <span>/</span>
        <Link
          to="/category/desain"
          className="hover:text-gray-700 transition-colors"
        >
          Desain
        </Link>
        <span>/</span>
        <span className="truncate max-w-[90px]" title="Gapai Karir Impianmu">
          Gapai Kari...
        </span>
        <span>/</span>
        <span className="text-gray-700 font-medium">Sertifikat</span>
      </div>

      {/* ── MAIN CARD ────────────────────────────────────────────────────── */}
      <main className="max-w-6xl mx-auto w-full px-6 py-6 flex-1">
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <div className="bg-green-50 rounded-xl p-8 sm:p-10 flex items-center justify-center mb-6">
            <CertificateIllustration />
          </div>

          <div className="flex items-start sm:items-center justify-between gap-6 flex-wrap">
            <div className="flex-1 min-w-[260px]">
              <h2 className="font-bold text-gray-900 text-base mb-1.5">
                Big 4 Auditor Financial Analyst
              </h2>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                Mulai transformasi dengan instruktur profesional, harga yang
                terjangkau, dan kurikulum terbaik
              </p>

              <div className="flex items-center gap-2 mb-2">
                <img
                  src="https://i.pravatar.cc/32?img=1"
                  alt="Jenna Ortega"
                  className="w-7 h-7 rounded-full object-cover"
                />
                <div>
                  <p className="text-xs font-semibold text-gray-800 leading-none">
                    Jenna Ortega
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    Senior Accountant di{" "}
                    <span className="font-semibold text-gray-600">Gojek</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <RatingStars rating={3.5} />
                <span className="text-xs text-gray-400 underline">
                  3.5 (86)
                </span>
              </div>
            </div>

            <button
              onClick={handleDownloadCertificate}
              className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors shrink-0"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Download Sertifikat
            </button>
          </div>
        </div>
      </main>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer className="bg-white border-t border-gray-100 mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row md:justify-between gap-8">
          <div>
            <p className="text-xl font-bold mb-4">
              <span className="text-gray-900">video</span>
              <span className="text-orange-500">belajar</span>
            </p>
            <p className="text-sm font-semibold text-gray-700 mb-2 max-w-xs">
              Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!
            </p>
            <p className="text-xs text-gray-400 mb-1">
              Jl. Usman Effendi No. 50 Lowokwaru, Malang
            </p>
            <p className="text-xs text-gray-400">+62-877-7123-1234</p>
          </div>

          <div className="grid grid-cols-3 gap-8 sm:gap-14">
            <div>
              <p className="text-sm font-bold text-gray-900 mb-3">Kategori</p>
              <ul className="space-y-2 text-xs text-gray-500">
                <li>Digital &amp; Teknologi</li>
                <li>Pemasaran</li>
                <li>Manajemen Bisnis</li>
                <li>Pengembangan Diri</li>
                <li>Desain</li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900 mb-3">Perusahaan</p>
              <ul className="space-y-2 text-xs text-gray-500">
                <li>Tentang Kami</li>
                <li>FAQ</li>
                <li>Kebijakan Privasi</li>
                <li>Ketentuan Layanan</li>
                <li>Bantuan</li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900 mb-3">Komunitas</p>
              <ul className="space-y-2 text-xs text-gray-500">
                <li>Tips Sukses</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
            <p className="text-xs text-gray-400">
              @2023 Gerobak Sayur All Rights Reserved.
            </p>
            <div className="flex items-center gap-2">
              {/* LinkedIn */}
              <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                <svg
                  className="w-3.5 h-3.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M4.98 3.5C4.98 4.6 4.1 5.5 3 5.5S1 4.6 1 3.5 1.9 1.5 3 1.5s1.98.9 1.98 2zM1.4 8.5h3.2V23H1.4V8.5zM8.7 8.5h3.07v1.98h.04c.43-.81 1.48-1.66 3.05-1.66 3.26 0 3.87 2.15 3.87 4.94V23h-3.2v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.49V23H8.7V8.5z" />
                </svg>
              </button>
              {/* Facebook */}
              <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                <svg
                  className="w-3.5 h-3.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.54V9.86c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22c4.78-.75 8.44-4.91 8.44-9.93z" />
                </svg>
              </button>
              {/* Instagram */}
              <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.2"
                    cy="6.8"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </button>
              {/* Twitter / X */}
              <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                <svg
                  className="w-3.5 h-3.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 5.92c-.74.33-1.53.55-2.36.65a4.12 4.12 0 001.8-2.27 8.2 8.2 0 01-2.61 1 4.1 4.1 0 00-7 3.74A11.65 11.65 0 013 4.9a4.1 4.1 0 001.27 5.47 4.07 4.07 0 01-1.86-.51 4.1 4.1 0 003.29 4.07 4.1 4.1 0 01-1.85.07 4.1 4.1 0 003.83 2.85A8.24 8.24 0 012 18.4a11.62 11.62 0 006.29 1.84c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.36-.01-.53A8.18 8.18 0 0022 5.92z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
