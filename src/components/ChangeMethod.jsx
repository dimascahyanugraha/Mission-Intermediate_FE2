import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logoVideoBelajar from "../assets/logo_video_belajar.png";

// ─── Icons ───────────────────────────────────────────────────────────────────
const FileIcon = () => (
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
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);
const VideoIcon = () => (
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
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);
const BookIcon = () => (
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
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);
const CertIcon = () => (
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
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);
const PenIcon = () => (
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
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
);
const GlobeIcon = () => (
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
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);
const ChevronDownIcon = () => (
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
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
const ChevronUpIcon = () => (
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
    <polyline points="18 15 12 9 6 15" />
  </svg>
);
const ChevronRightIcon = () => (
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
);
const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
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

// ─── Stepper ─────────────────────────────────────────────────────────────────
function Stepper({ currentStep }) {
  const steps = ["Pilih Metode", "Bayar", "Selesai"];
  return (
    <div className="flex items-center gap-0">
      {steps.map((label, i) => {
        const stepNum = i + 1;
        const isActive = stepNum === currentStep;
        const isDone = stepNum < currentStep;
        return (
          <div key={label} className="flex items-center">
            <div className="flex items-center gap-1.5">
              {/* Circle */}
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
                  ${
                    isActive || isDone
                      ? "bg-green-500 border-green-500 text-white"
                      : "bg-white border-gray-300 text-gray-400"
                  }`}
              >
                {isDone ? (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  stepNum
                )}
              </div>
              <span
                className={`text-xs font-medium ${isActive || isDone ? "text-green-600" : "text-gray-400"}`}
              >
                {label}
              </span>
            </div>
            {/* Line between steps */}
            {i < steps.length - 1 && (
              <div
                className={`w-16 h-px mx-2 ${stepNum < currentStep ? "bg-green-500" : "bg-gray-300"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Accordion ───────────────────────────────────────────────────────────────
function AccordionItem({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-4 py-3 text-left bg-white hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="text-sm text-gray-700">{title}</span>
        <span className="text-gray-400">
          {open ? <ChevronUpIcon /> : <ChevronDownIcon />}
        </span>
      </button>
      {open && (
        <div className="px-4 pb-4 bg-white border-t border-gray-100">
          {children}
        </div>
      )}
    </div>
  );
}

// ─── Navbar with Stepper ─────────────────────────────────────────────────────
function StepperNavbar({ currentStep }) {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/">
          <img src={logoVideoBelajar} alt="videobelajar" className="h-7" />
        </Link>
        <Stepper currentStep={currentStep} />
        {/* spacer to center stepper */}
        <div className="w-24" />
      </div>
    </header>
  );
}

// ─── Course Card ─────────────────────────────────────────────────────────────
function CourseCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=400&h=180&fit=crop"
        alt="Course"
        className="w-full h-36 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-sm text-gray-900 leading-snug mb-2">
          Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product
          Manager.
        </h3>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-green-500 font-bold text-sm">Rp 250K</span>
          <span className="text-gray-400 text-xs line-through">Rp 500K</span>
          <span className="bg-yellow-400 text-white text-xs font-bold px-2 py-0.5 rounded-full ml-auto">
            Diskon 50%
          </span>
        </div>

        <p className="text-xs font-semibold text-gray-800 mb-2">
          Kelas Ini Sudah Termasuk
        </p>
        <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 mb-3">
          {[
            [<FileIcon />, "Ujian Akhir"],
            [<VideoIcon />, "49 Video"],
            [<BookIcon />, "7 Dokumen"],
            [<CertIcon />, "Sertifikat"],
            [<PenIcon />, "Pretest"],
          ].map(([icon, label]) => (
            <div
              key={label}
              className="flex items-center gap-1.5 text-xs text-gray-600"
            >
              <span className="text-gray-400">{icon}</span>
              {label}
            </div>
          ))}
        </div>

        <p className="text-xs font-semibold text-gray-800 mb-1.5">
          Bahasa Pengantar
        </p>
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <span className="text-gray-400">
            <GlobeIcon />
          </span>
          Bahasa Indonesia
        </div>
      </div>
    </div>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Brand */}
          <div className="flex-1">
            <img
              src={logoVideoBelajar}
              alt="videobelajar"
              className="h-7 mb-3"
            />
            <p className="text-xs text-gray-500 leading-relaxed mb-2">
              Gali Potensi Anda Melalui Pembelajaran Video di harisenin.id
            </p>
            <p className="text-xs text-gray-500 leading-relaxed">
              Jl. Usman Effendi No. 50 Lowokwaru, Malang
              <br />
              +62 877-7123-1234
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <div>
              <p className="text-xs font-semibold text-gray-800 mb-3">
                Perusahaan
              </p>
              {["Perusahaan", "Komunitas"].map((item) => (
                <button
                  key={item}
                  className="flex items-center justify-between w-full text-xs text-gray-500 hover:text-gray-800 transition-colors py-1.5 border-b border-gray-100"
                >
                  {item}
                  <ChevronRightIcon />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-5 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Social icons */}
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
          <p className="text-xs text-gray-400">
            @2023 Gerobak Sayur All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function PilihMetodePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <StepperNavbar currentStep={1} />

      <main className="flex-1">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex gap-6 items-start">
            {/* ── LEFT COLUMN ── */}
            <div className="flex-1 flex flex-col gap-4">
              {/* Ringkasan Belanja */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <h2 className="font-bold text-sm text-gray-900 mb-4">
                  Ringkasan Belanja
                </h2>

                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500">
                    Total Harga (3 barang)
                  </span>
                  <span className="text-xs text-gray-800 font-medium">
                    Rp 767.500
                  </span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs text-gray-500">Ongkos Kirim</span>
                  <span className="text-xs text-gray-800 font-medium">
                    Rp 7.000
                  </span>
                </div>

                <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                  <span className="text-sm font-bold text-gray-900">
                    Total Pembayaran
                  </span>
                  <span className="text-sm font-bold text-green-500">
                    Rp 774.500
                  </span>
                </div>
              </div>

              {/* Ubah Metode Pembayaran */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <h2 className="font-bold text-sm text-gray-900 mb-4">
                  Ubah Metode Pembayaran
                </h2>

                <div className="flex flex-col gap-3 mb-5">
                  <AccordionItem title="Transfer Bank">
                    <ol className="list-decimal list-inside text-xs text-green-600 space-y-1 mt-3 ml-1">
                      {[
                        "Masukkan kartu ATM dan PIN BCA Anda",
                        'Di menu utama, pilih "Transaksi Lainnya". Pilih "Transfer". Pilih "Ke BCA Virtual Account"',
                        "Masukkan nomor Virtual Account",
                        'Pastikan data Virtual Account Anda benar, kemudian masukkan angka yang perlu Anda bayarkan, kemudian pilih "Benar"',
                        'Cek dan perhatikan konfirmasi pembayaran dari layar ATM, jika sudah benar pilih "Ya", atau pilih "Tidak" jika data di layar masih salah',
                        'Transaksi Anda sudah selesai. Pilih "Tidak" untuk tidak melanjutkan transaksi lain',
                      ].map((step, i) => (
                        <li key={i}>
                          <span className="text-gray-600">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </AccordionItem>

                  <AccordionItem title="E-Wallet">
                    <ol className="list-decimal list-inside text-xs text-green-600 space-y-1 mt-3 ml-1">
                      {[
                        "Buka aplikasi e-wallet pilihan Anda (GoPay, OVO, DANA, dll.)",
                        'Pilih menu "Bayar" atau "Transfer"',
                        "Masukkan nomor Virtual Account atau scan QR Code",
                        "Konfirmasi jumlah pembayaran",
                        "Masukkan PIN untuk menyelesaikan transaksi",
                        "Transaksi Anda telah selesai",
                      ].map((step, i) => (
                        <li key={i}>
                          <span className="text-gray-600">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </AccordionItem>

                  <AccordionItem title="Kartu Kredit/Debit">
                    <ol className="list-decimal list-inside text-xs text-green-600 space-y-1 mt-3 ml-1">
                      {[
                        "Masukkan nomor kartu kredit/debit Anda",
                        "Masukkan tanggal kadaluarsa kartu",
                        "Masukkan kode CVV/CVC yang tertera di belakang kartu",
                        "Masukkan nama pemegang kartu sesuai yang tertera di kartu",
                        'Klik "Bayar Sekarang" dan ikuti proses 3D Secure',
                        "Masukkan kode OTP yang dikirimkan ke nomor HP terdaftar",
                        "Pembayaran berhasil dilakukan",
                      ].map((step, i) => (
                        <li key={i}>
                          <span className="text-gray-600">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </AccordionItem>
                </div>

                <button
                  onClick={() => navigate("/paid")}
                  className="w-full bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-3 rounded-lg transition-colors"
                >
                  Bayar Sekarang
                </button>
              </div>
            </div>

            {/* ── RIGHT COLUMN ── */}
            <div className="w-64 flex-shrink-0">
              <CourseCard />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
