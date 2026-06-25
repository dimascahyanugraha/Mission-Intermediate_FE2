import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function BankLogo({ id }) {
  const logos = {
    bca: (
      <svg viewBox="0 0 32 32" className="w-6 h-6">
        <circle cx="16" cy="16" r="16" fill="#1A4FA0" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fontSize="11"
          fontWeight="bold"
          fill="white"
          fontFamily="Arial"
        >
          BCA
        </text>
      </svg>
    ),
    bni: (
      <svg viewBox="0 0 32 32" className="w-6 h-6">
        <circle cx="16" cy="16" r="16" fill="#FF6600" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fontSize="10"
          fontWeight="bold"
          fill="white"
          fontFamily="Arial"
        >
          BNI
        </text>
      </svg>
    ),
    bri: (
      <svg viewBox="0 0 32 32" className="w-6 h-6">
        <circle cx="16" cy="16" r="16" fill="#00529C" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fontSize="10"
          fontWeight="bold"
          fill="white"
          fontFamily="Arial"
        >
          BRI
        </text>
      </svg>
    ),
    mandiri: (
      <svg viewBox="0 0 32 32" className="w-6 h-6">
        <circle cx="16" cy="16" r="16" fill="#003D79" />
        <text
          x="16"
          y="20"
          textAnchor="middle"
          fontSize="7"
          fontWeight="bold"
          fill="#FFC200"
          fontFamily="Arial"
        >
          mandiri
        </text>
      </svg>
    ),
  };
  return logos[id] || null;
}

function EwalletLogo({ id }) {
  const logos = {
    dana: (
      <svg viewBox="0 0 32 32" className="w-6 h-6">
        <circle cx="16" cy="16" r="16" fill="#108EE9" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fontSize="9"
          fontWeight="bold"
          fill="white"
          fontFamily="Arial"
        >
          DANA
        </text>
      </svg>
    ),
    ovo: (
      <svg viewBox="0 0 32 32" className="w-6 h-6">
        <circle
          cx="16"
          cy="16"
          r="16"
          fill="white"
          stroke="#4B2A82"
          strokeWidth="2"
        />
        <circle cx="16" cy="16" r="7" fill="#4B2A82" />
      </svg>
    ),
    linkaja: (
      <svg viewBox="0 0 32 32" className="w-6 h-6">
        <rect x="2" y="2" width="28" height="28" rx="7" fill="#E4002B" />
        <text
          x="16"
          y="20"
          textAnchor="middle"
          fontSize="6.5"
          fontWeight="bold"
          fill="white"
          fontFamily="Arial"
        >
          Link
        </text>
        <text
          x="16"
          y="26"
          textAnchor="middle"
          fontSize="6.5"
          fontWeight="bold"
          fill="white"
          fontFamily="Arial"
        >
          Aja
        </text>
      </svg>
    ),
    shopeepay: (
      <svg viewBox="0 0 32 32" className="w-6 h-6">
        <rect x="2" y="2" width="28" height="28" rx="14" fill="#EE4D2D" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fontSize="14"
          fontWeight="bold"
          fill="white"
          fontFamily="Arial"
        >
          S
        </text>
      </svg>
    ),
  };
  return logos[id] || null;
}

function CardLogos() {
  return (
    <div className="flex items-center gap-3">
      {/* Mastercard */}
      <svg viewBox="0 0 48 30" className="h-6 w-9">
        <circle cx="18" cy="15" r="10" fill="#EB001B" />
        <circle cx="30" cy="15" r="10" fill="#F79E1B" />
        <path d="M24 7a10 10 0 010 16 10 10 0 010-16z" fill="#FF5F00" />
      </svg>
      {/* Visa */}
      <svg viewBox="0 0 48 16" className="h-4 w-12">
        <text
          x="0"
          y="13"
          fontSize="14"
          fontWeight="bold"
          fontStyle="italic"
          fill="#1A1F71"
          fontFamily="Arial"
        >
          VISA
        </text>
      </svg>
      {/* JCB */}
      <svg viewBox="0 0 40 26" className="h-6 w-9">
        <rect x="0" y="0" width="12" height="26" rx="2" fill="#0B4EA2" />
        <rect x="14" y="0" width="12" height="26" rx="2" fill="#D8232A" />
        <rect x="28" y="0" width="12" height="26" rx="2" fill="#0F9B48" />
        <text
          x="6"
          y="17"
          textAnchor="middle"
          fontSize="8"
          fontWeight="bold"
          fill="white"
          fontFamily="Arial"
        >
          J
        </text>
        <text
          x="20"
          y="17"
          textAnchor="middle"
          fontSize="8"
          fontWeight="bold"
          fill="white"
          fontFamily="Arial"
        >
          C
        </text>
        <text
          x="34"
          y="17"
          textAnchor="middle"
          fontSize="8"
          fontWeight="bold"
          fill="white"
          fontFamily="Arial"
        >
          B
        </text>
      </svg>
    </div>
  );
}

const bankOptions = [
  { id: "bca", name: "Bank BCA" },
  { id: "bni", name: "Bank BNI" },
  { id: "bri", name: "Bank BRI" },
  { id: "mandiri", name: "Bank Mandiri" },
];

const ewalletOptions = [
  { id: "dana", name: "Dana" },
  { id: "ovo", name: "OVO" },
  { id: "linkaja", name: "LinkAja" },
  { id: "shopeepay", name: "Shopee Pay" },
];

function PaymentSection({ title, open, onToggle, children }) {
  return (
    <div className="mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between border border-gray-200 rounded-lg px-4 py-3.5 text-left"
      >
        <span className="font-semibold text-gray-800 text-sm">{title}</span>
        <svg
          className={`w-4 h-4 text-gray-500 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            d="M19 9l-7 7-7-7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && <div className="flex flex-col gap-3 mt-3">{children}</div>}
    </div>
  );
}

function PaymentOption({ option, type, selected, onSelect }) {
  return (
    <button
      onClick={onSelect}
      className="w-full flex items-center justify-between border border-gray-200 rounded-lg px-4 py-3.5 hover:border-gray-300 transition-colors"
    >
      <span className="flex items-center gap-3">
        {type === "bank" ? (
          <BankLogo id={option.id} />
        ) : (
          <EwalletLogo id={option.id} />
        )}
        <span className="text-sm text-gray-700">{option.name}</span>
      </span>
      {selected && (
        <span className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center">
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            viewBox="0 0 24 24"
          >
            <path
              d="M5 13l4 4L19 7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </button>
  );
}

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [openSections, setOpenSections] = useState({
    bank: true,
    ewallet: true,
    card: true,
  });
  const toggleSection = (key) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  const [selectedPayment, setSelectedPayment] = useState("bca");

  const coursePrice = 767500;
  const adminFee = 7000;
  const total = coursePrice + adminFee;

  const formatRupiah = (value) => "Rp " + value.toLocaleString("id-ID");

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-green-600">
            Beranda
          </Link>{" "}
          /{" "}
          <Link to={`/course/${id}`} className="hover:text-green-600">
            Desain
          </Link>{" "}
          / <span className="text-gray-700">Checkout</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT COLUMN */}
          <div className="flex-1 flex flex-col gap-8">
            {/* METODE PEMBAYARAN */}
            <section className="border border-gray-100 rounded-xl p-6">
              <h2 className="font-bold text-gray-900 mb-5">
                Metode Pembayaran
              </h2>

              <PaymentSection
                title="Transfer Bank"
                open={openSections.bank}
                onToggle={() => toggleSection("bank")}
              >
                {bankOptions.map((bank) => (
                  <PaymentOption
                    key={bank.id}
                    option={bank}
                    type="bank"
                    selected={selectedPayment === bank.id}
                    onSelect={() => setSelectedPayment(bank.id)}
                  />
                ))}
              </PaymentSection>

              <PaymentSection
                title="E-Wallet"
                open={openSections.ewallet}
                onToggle={() => toggleSection("ewallet")}
              >
                {ewalletOptions.map((wallet) => (
                  <PaymentOption
                    key={wallet.id}
                    option={wallet}
                    type="ewallet"
                    selected={selectedPayment === wallet.id}
                    onSelect={() => setSelectedPayment(wallet.id)}
                  />
                ))}
              </PaymentSection>

              <PaymentSection
                title="Kartu Kredit/Debit"
                open={openSections.card}
                onToggle={() => toggleSection("card")}
              >
                <div className="border border-gray-200 rounded-lg px-4 py-3.5">
                  <CardLogos />
                </div>
              </PaymentSection>
            </section>

            {/* RINGKASAN PESANAN */}
            <section className="border border-gray-100 rounded-xl p-6">
              <h2 className="font-bold text-gray-900 mb-5">
                Ringkasan Pesanan
              </h2>

              <div className="flex items-start justify-between mb-4">
                <p className="text-sm text-gray-500 max-w-sm">
                  Video Learning: Gapai Karier Impianmu sebagai Seorang UI/UX
                  Designer & Product Manager.
                </p>
                <span className="text-sm font-semibold text-gray-800 shrink-0 ml-4">
                  {formatRupiah(coursePrice)}
                </span>
              </div>

              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-500">Biaya Admin</p>
                <span className="text-sm font-semibold text-gray-800">
                  {formatRupiah(adminFee)}
                </span>
              </div>

              <div className="border-t border-gray-100 pt-4 flex items-center justify-between mb-5">
                <p className="font-bold text-gray-900">Total Pembayaran</p>
                <span className="font-bold text-green-600 text-lg">
                  {formatRupiah(total)}
                </span>
              </div>

              <button
                onClick={() => navigate("/payment")}
                className="w-full bg-green-500 hover:bg-green-400 text-white font-semibold text-sm py-3.5 rounded-lg transition-colors"
              >
                Beli Sekarang
              </button>
            </section>
          </div>

          {/* RIGHT COLUMN */}
          <aside className="w-full lg:w-80 shrink-0">
            <div className="border border-gray-100 rounded-xl p-5 lg:sticky lg:top-24">
              <img
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=220&fit=crop"
                alt="course"
                className="w-full h-36 object-cover rounded-lg mb-4"
              />
              <h3 className="font-bold text-gray-900 leading-snug mb-3">
                Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product
                Manager.
              </h3>
              <div className="flex items-center gap-2 mb-5">
                <span className="text-green-600 font-bold text-lg">
                  Rp 250K
                </span>
                <span className="text-gray-400 line-through text-sm">
                  Rp 500K
                </span>
                <span className="bg-yellow-400 text-white text-xs font-semibold px-2 py-0.5 rounded-md">
                  Diskon 50%
                </span>
              </div>

              <h4 className="text-sm font-semibold text-gray-800 mb-3">
                Kelas Ini Sudah Termasuk
              </h4>
              <div className="grid grid-cols-2 gap-y-3 text-sm text-gray-600 mb-5">
                <span className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <path d="M14 2v6h6" />
                  </svg>
                  Ujian Akhir
                </span>
                <span className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <rect x="2" y="6" width="15" height="12" rx="2" />
                    <path d="M17 10l5-3v10l-5-3" />
                  </svg>
                  49 Video
                </span>
                <span className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <path d="M8 8h8M8 12h8M8 16h5" />
                  </svg>
                  7 Dokumen
                </span>
                <span className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                  </svg>
                  Sertifikat
                </span>
                <span className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 3l9 4-9 4-9-4 9-4z" />
                    <path d="M3 11v4c0 2 4 4 9 4s9-2 9-4v-4" />
                  </svg>
                  Pretest
                </span>
              </div>

              <h4 className="text-sm font-semibold text-gray-800 mb-3">
                Bahasa Pengantar
              </h4>
              <span className="flex items-center gap-2 text-sm text-gray-600">
                <svg
                  className="w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c2.5 2.5 4 5.5 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.5-4-9s1.5-6.5 4-9z" />
                </svg>
                Bahasa Indonesia
              </span>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
