import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import logoVideoBelajar from "../assets/logo_video_belajar.png";

// Icons
const FileIcon = () => (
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
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);
const VideoIcon = () => (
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
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);
const BookIcon = () => (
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
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);
const CertIcon = () => (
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
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);
const PenIcon = () => (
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
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
);
const GlobeIcon = () => (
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

// ─── Stepper ─────────────────────────────────────────────────────────────────
function Stepper({ currentStep }) {
  const steps = ["Pilih Metode", "Bayar", "Selesai"];
  return (
    <div className="flex items-center">
      {steps.map((label, i) => {
        const stepNum = i + 1;
        const isActive = stepNum === currentStep;
        const isDone = stepNum < currentStep;
        return (
          <div key={label} className="flex items-center">
            <div className="flex items-center gap-1.5">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
                ${isActive || isDone ? "bg-green-500 border-green-500 text-white" : "bg-white border-gray-300 text-gray-400"}`}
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
function AccordionItem({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-4 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="font-semibold text-sm text-gray-800">{title}</span>
        <span className="text-gray-500">
          {open ? <ChevronUpIcon /> : <ChevronDownIcon />}
        </span>
      </button>
      {open && <div className="px-4 pb-4 bg-white">{children}</div>}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function PembayaranPage() {
  // ✅ FIX 1: useNavigate dipanggil di sini agar navigate tersedia
  const navigate = useNavigate();

  const [copied, setCopied] = useState(false);
  const nomorVA = "11739 081234567890";

  const handleCopy = () => {
    navigator.clipboard.writeText(nomorVA.replace(/\s/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar dengan Stepper — step 2 (Bayar) aktif */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/">
            <img src={logoVideoBelajar} alt="videobelajar" className="h-7" />
          </Link>
          <Stepper currentStep={2} />
          <div className="w-24" />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex gap-6 items-start">
          {/* ── LEFT COLUMN ── */}
          <div className="flex-1 flex flex-col gap-6">
            {/* Card 1: Metode Pembayaran + Ringkasan */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-bold text-base text-gray-900 mb-4">
                Metode Pembayaran
              </h2>
              <div className="border border-gray-200 rounded-lg p-6 flex flex-col items-center mb-6">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/5/5c/Bank_Central_Asia.svg"
                  alt="BCA"
                  className="h-8 mb-2"
                />
                <p className="text-sm text-gray-700 font-medium mt-1">
                  Bayar Melalui Virtual Account BCA
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm text-gray-500">{nomorVA}</span>
                  <button
                    onClick={handleCopy}
                    className="text-orange-500 text-sm font-semibold hover:text-orange-600 transition-colors"
                  >
                    {copied ? "Tersalin!" : "Salin"}
                  </button>
                </div>
              </div>

              {/* Ringkasan Pesanan */}
              <div className="border-t border-gray-100 pt-5">
                <h2 className="font-bold text-base text-gray-900 mb-4">
                  Ringkasan Pesanan
                </h2>
                <div className="flex justify-between items-start mb-3">
                  <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
                    Video Learning: Gapai Karier Impianmu sebagai Seorang UI/UX
                    Designer & Product Manager.
                  </p>
                  <span className="text-sm text-gray-800 font-medium ml-6 whitespace-nowrap">
                    Rp 767.500
                  </span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <p className="text-sm text-gray-500">Biaya Admin</p>
                  <span className="text-sm text-gray-800 font-medium">
                    Rp 7.000
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm text-gray-900">
                      Total Pembayaran
                    </span>
                    <span className="font-bold text-base text-green-500">
                      Rp 774.500
                    </span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-5">
                  <button
                    onClick={() => navigate("/changemethod")}
                    className="flex-1 border border-green-500 text-green-500 font-semibold text-sm py-3 rounded-lg hover:bg-green-50 transition-colors"
                  >
                    Ganti Metode Pembayaran
                  </button>
                  <button
                    onClick={() => navigate("/paid")}
                    className="flex-1 bg-green-500 text-white font-semibold text-sm py-3 rounded-lg hover:bg-green-600 transition-colors"
                  >
                    Bayar Sekarang
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2: Tata Cara Pembayaran */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-bold text-base text-gray-900 mb-4">
                Tata Cara Pembayaran
              </h2>
              <div className="flex flex-col gap-3">
                <AccordionItem title="Transfer Bank">
                  <div className="mt-3 flex flex-col gap-3">
                    <AccordionItem title="ATM BCA">
                      <ol className="list-decimal list-inside text-sm text-green-600 space-y-1 mt-2 ml-1">
                        {[
                          "Masukkan kartu ATM dan PIN BCA Anda",
                          'Di menu utama, pilih "Transaksi Lainnya". Pilih "Transfer". Pilih "Ke BCA Virtual Account"',
                          "Masukkan nomor Virtual Account",
                          'Pastikan data Virtual Account Anda benar, kemudian masukkan angka yang perlu Anda bayarkan, kemudian pilih "Benar"',
                          'Cek dan perhatikan konfirmasi pembayaran dari layar ATM, jika sudah benar pilih "Ya", atau pilih "Tidak" jika data di layar masih salah',
                          'Transaksi Anda sudah selesai. Pilih "Tidak" untuk tidak melanjutkan transaksi lain',
                        ].map((s, i) => (
                          <li key={i}>
                            <span className="text-gray-600">{s}</span>
                          </li>
                        ))}
                      </ol>
                    </AccordionItem>
                    <AccordionItem title="Mobile Banking BCA">
                      <ol className="list-decimal list-inside text-sm text-green-600 space-y-1 mt-2 ml-1">
                        {[
                          "Buka Aplikasi BCA Mobile",
                          'Pilih "m-BCA", kemudian pilih "m-Transfer"',
                          'Pilih "BCA Virtual Account"',
                          'Masukkan nomor Virtual Account, lalu pilih "OK"',
                          'Klik tombol "Send" yang berada di sudut kanan atas aplikasi untuk melakukan transfer',
                          'Klik "OK" untuk melanjutkan pembayaran',
                          "Masukkan PIN Anda untuk meng-otorisasi transaksi",
                          "Transaksi Anda telah selesai",
                        ].map((s, i) => (
                          <li key={i}>
                            <span className="text-gray-600">{s}</span>
                          </li>
                        ))}
                      </ol>
                    </AccordionItem>
                    <AccordionItem title="Internet Banking BCA">
                      <ol className="list-decimal list-inside text-sm text-green-600 space-y-1 mt-2 ml-1">
                        {[
                          "Login ke KlikBCA Individual",
                          'Pilih "Transfer", kemudian pilih "Transfer ke BCA Virtual Account"',
                          "Masukkan nomor Virtual Account",
                          'Pilih "Lanjutkan" untuk melanjutkan pembayaran',
                          'Masukkan "RESPON KEYBCA APPLI 1" yang muncul pada Token BCA Anda, lalu klik tombol "Kirim"',
                          "Pembayaran telah selesai",
                        ].map((s, i) => (
                          <li key={i}>
                            <span className="text-gray-600">{s}</span>
                          </li>
                        ))}
                      </ol>
                    </AccordionItem>
                  </div>
                </AccordionItem>

                <AccordionItem title="E-Wallet">
                  <ol className="list-decimal list-inside text-sm text-green-600 space-y-1 mt-2 ml-1">
                    {[
                      "Buka aplikasi e-wallet pilihan Anda (GoPay, OVO, DANA, dll.)",
                      'Pilih menu "Bayar" atau "Transfer"',
                      "Masukkan nomor Virtual Account atau scan QR Code",
                      "Konfirmasi jumlah pembayaran",
                      "Masukkan PIN untuk menyelesaikan transaksi",
                      "Transaksi Anda telah selesai",
                    ].map((s, i) => (
                      <li key={i}>
                        <span className="text-gray-600">{s}</span>
                      </li>
                    ))}
                  </ol>
                </AccordionItem>

                <AccordionItem title="Kartu Kredit/Debit">
                  <ol className="list-decimal list-inside text-sm text-green-600 space-y-1 mt-2 ml-1">
                    {[
                      "Masukkan nomor kartu kredit/debit Anda",
                      "Masukkan tanggal kadaluarsa kartu",
                      "Masukkan kode CVV/CVC yang tertera di belakang kartu",
                      "Masukkan nama pemegang kartu sesuai yang tertera di kartu",
                      'Klik "Bayar Sekarang" dan ikuti proses 3D Secure',
                      "Masukkan kode OTP yang dikirimkan ke nomor HP terdaftar",
                      "Pembayaran berhasil dilakukan",
                    ].map((s, i) => (
                      <li key={i}>
                        <span className="text-gray-600">{s}</span>
                      </li>
                    ))}
                  </ol>
                </AccordionItem>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div className="w-72 flex-shrink-0">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=400&h=200&fit=crop"
                alt="Course"
                className="w-full h-44 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-sm text-gray-900 leading-snug mb-3">
                  Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product
                  Manager.
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-green-500 font-bold text-base">
                    Rp 250K
                  </span>
                  <span className="text-gray-400 text-sm line-through">
                    Rp 500K
                  </span>
                  <span className="bg-yellow-400 text-white text-xs font-bold px-2 py-0.5 rounded-full ml-auto">
                    Diskon 50%
                  </span>
                </div>
                <p className="text-sm font-semibold text-gray-800 mb-3">
                  Kelas Ini Sudah Termasuk
                </p>
                <div className="grid grid-cols-2 gap-y-2 gap-x-2 mb-4">
                  {[
                    [<FileIcon />, "Ujian Akhir"],
                    [<VideoIcon />, "49 Video"],
                    [<BookIcon />, "7 Dokumen"],
                    [<CertIcon />, "Sertifikat"],
                    [<PenIcon />, "Pretest"],
                  ].map(([icon, label]) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 text-xs text-gray-600"
                    >
                      <span className="text-gray-400">{icon}</span>
                      {label}
                    </div>
                  ))}
                </div>
                <p className="text-sm font-semibold text-gray-800 mb-2">
                  Bahasa Pengantar
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <span className="text-gray-400">
                    <GlobeIcon />
                  </span>
                  Bahasa Indonesia
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
