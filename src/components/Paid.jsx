import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";

// ─── Ilustrasi SVG: Berhasil ──────────────────────────────────────────────────
function IllustrationBerhasil() {
  return (
    <svg
      viewBox="0 0 380 300"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-xs mx-auto"
    >
      <ellipse cx="190" cy="200" rx="155" ry="95" fill="#f3f4f6" />
      <rect
        x="120"
        y="60"
        width="110"
        height="185"
        rx="14"
        ry="14"
        fill="#1f2937"
      />
      <rect
        x="126"
        y="70"
        width="98"
        height="165"
        rx="8"
        ry="8"
        fill="#fef3c7"
      />
      <path
        d="M120 82 Q175 60 230 82"
        fill="#f59e0b"
        stroke="#92400e"
        strokeWidth="1"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={i}
          x1={130 + i * 20}
          y1="62"
          x2={124 + i * 20}
          y2="82"
          stroke="#1f2937"
          strokeWidth="8"
        />
      ))}
      <path
        d="M120 82 Q175 70 230 82"
        fill="none"
        stroke="#92400e"
        strokeWidth="1.5"
      />
      <circle cx="175" cy="155" r="28" fill="white" />
      <circle cx="175" cy="155" r="22" fill="#22c55e" />
      <polyline
        points="163,155 172,164 188,144"
        fill="none"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="140" y="190" width="70" height="7" rx="3.5" fill="#e5e7eb" />
      <rect x="148" y="203" width="54" height="6" rx="3" fill="#e5e7eb" />
      <rect x="134" y="218" width="38" height="11" rx="5.5" fill="#e5e7eb" />
      <rect x="176" y="218" width="38" height="11" rx="5.5" fill="#f59e0b" />
      <rect
        x="82"
        y="185"
        width="72"
        height="46"
        rx="7"
        fill="#111827"
        transform="rotate(-20 82 185)"
      />
      <rect
        x="85"
        y="200"
        width="55"
        height="7"
        rx="2"
        fill="#374151"
        transform="rotate(-20 85 200)"
      />
      <circle
        cx="104"
        cy="196"
        r="6"
        fill="#f59e0b"
        transform="rotate(-20 104 196)"
      />
      <circle cx="218" cy="75" r="14" fill="#fef3c7" />
      <text x="211" y="80" fontSize="13">
        👍
      </text>
      <circle cx="118" cy="118" r="14" fill="#fef3c7" />
      <text x="111" y="123" fontSize="13">
        🛒
      </text>
      <circle cx="112" cy="160" r="12" fill="#fef3c7" />
      <text x="106" y="165" fontSize="11">
        %
      </text>
      <circle cx="272" cy="105" r="18" fill="#fde68a" />
      <ellipse cx="272" cy="90" rx="10" ry="6" fill="#1f2937" />
      <circle cx="272" cy="85" r="6" fill="#1f2937" />
      <path
        d="M250 140 Q252 120 272 118 Q292 120 294 140 L296 185 L248 185 Z"
        fill="#f59e0b"
      />
      <path
        d="M250 140 Q230 148 222 155"
        stroke="#fde68a"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M294 140 Q300 160 296 185"
        stroke="#f59e0b"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="252" y="183" width="18" height="50" rx="4" fill="#1f2937" />
      <rect x="272" y="183" width="18" height="50" rx="4" fill="#1f2937" />
      <ellipse cx="261" cy="233" rx="10" ry="5" fill="#f472b6" />
      <ellipse cx="281" cy="233" rx="10" ry="5" fill="#f472b6" />
      <rect x="255" y="228" width="5" height="10" rx="2" fill="#f472b6" />
      <rect x="275" y="228" width="5" height="10" rx="2" fill="#f472b6" />
      <rect x="300" y="190" width="45" height="45" rx="4" fill="#d1d5db" />
      <line
        x1="322"
        y1="190"
        x2="322"
        y2="235"
        stroke="#9ca3af"
        strokeWidth="1.5"
      />
      <line
        x1="300"
        y1="212"
        x2="345"
        y2="212"
        stroke="#9ca3af"
        strokeWidth="1.5"
      />
      <rect x="303" y="235" width="5" height="15" rx="2" fill="#9ca3af" />
      <rect x="337" y="235" width="5" height="15" rx="2" fill="#9ca3af" />
      <rect x="316" y="172" width="5" height="18" rx="2" fill="#6b7280" />
      <ellipse cx="318" cy="165" rx="10" ry="12" fill="#84cc16" />
      <ellipse cx="312" cy="170" rx="7" ry="9" fill="#65a30d" />
    </svg>
  );
}

// ─── Ilustrasi SVG: Tertunda ──────────────────────────────────────────────────
function IllustrationTertunda() {
  return (
    <svg
      viewBox="0 0 380 300"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-xs mx-auto"
    >
      <ellipse cx="190" cy="200" rx="155" ry="95" fill="#f3f4f6" />
      <rect
        x="120"
        y="60"
        width="110"
        height="185"
        rx="14"
        ry="14"
        fill="#1f2937"
      />
      <rect
        x="126"
        y="70"
        width="98"
        height="165"
        rx="8"
        ry="8"
        fill="#fef3c7"
      />
      <path
        d="M120 82 Q175 60 230 82"
        fill="#f59e0b"
        stroke="#92400e"
        strokeWidth="1"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={i}
          x1={130 + i * 20}
          y1="62"
          x2={124 + i * 20}
          y2="82"
          stroke="#1f2937"
          strokeWidth="8"
        />
      ))}
      <circle cx="175" cy="155" r="28" fill="white" />
      <circle cx="175" cy="155" r="22" fill="#ca8a04" />
      <rect x="173" y="140" width="4" height="14" rx="2" fill="white" />
      <circle cx="175" cy="160" r="2.5" fill="white" />
      <rect x="140" y="190" width="70" height="7" rx="3.5" fill="#e5e7eb" />
      <rect x="148" y="203" width="54" height="6" rx="3" fill="#e5e7eb" />
      <rect x="134" y="218" width="38" height="11" rx="5.5" fill="#e5e7eb" />
      <rect x="176" y="218" width="38" height="11" rx="5.5" fill="#f59e0b" />
      <rect
        x="82"
        y="185"
        width="72"
        height="46"
        rx="7"
        fill="#111827"
        transform="rotate(-20 82 185)"
      />
      <rect
        x="85"
        y="200"
        width="55"
        height="7"
        rx="2"
        fill="#374151"
        transform="rotate(-20 85 200)"
      />
      <circle
        cx="104"
        cy="196"
        r="6"
        fill="#f59e0b"
        transform="rotate(-20 104 196)"
      />
      <circle cx="218" cy="75" r="14" fill="#fef3c7" />
      <text x="211" y="80" fontSize="13">
        👍
      </text>
      <circle cx="118" cy="118" r="14" fill="#fef3c7" />
      <text x="111" y="123" fontSize="13">
        🛒
      </text>
      <circle cx="112" cy="160" r="12" fill="#fef3c7" />
      <text x="106" y="165" fontSize="11">
        %
      </text>
      <circle cx="272" cy="105" r="18" fill="#fde68a" />
      <path d="M256 100 Q262 88 272 87 Q282 88 288 100" fill="#1f2937" />
      <circle
        cx="266"
        cy="105"
        r="5"
        fill="none"
        stroke="#1f2937"
        strokeWidth="1.5"
      />
      <circle
        cx="278"
        cy="105"
        r="5"
        fill="none"
        stroke="#1f2937"
        strokeWidth="1.5"
      />
      <line
        x1="271"
        y1="105"
        x2="273"
        y2="105"
        stroke="#1f2937"
        strokeWidth="1.5"
      />
      <path
        d="M248 145 Q252 122 272 120 Q292 122 296 145 L298 190 L246 190 Z"
        fill="#f59e0b"
      />
      <rect x="260" y="165" width="24" height="16" rx="4" fill="#d97706" />
      <path
        d="M248 145 Q228 152 222 158"
        stroke="#fde68a"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M296 145 Q306 162 300 185"
        stroke="#f59e0b"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="252" y="188" width="18" height="48" rx="4" fill="#374151" />
      <rect x="272" y="188" width="18" height="48" rx="4" fill="#374151" />
      <ellipse cx="261" cy="236" rx="11" ry="5" fill="#f59e0b" />
      <ellipse cx="281" cy="236" rx="11" ry="5" fill="#f59e0b" />
      <rect x="300" y="190" width="45" height="45" rx="4" fill="#d1d5db" />
      <line
        x1="322"
        y1="190"
        x2="322"
        y2="235"
        stroke="#9ca3af"
        strokeWidth="1.5"
      />
      <line
        x1="300"
        y1="212"
        x2="345"
        y2="212"
        stroke="#9ca3af"
        strokeWidth="1.5"
      />
      <rect x="303" y="235" width="5" height="15" rx="2" fill="#9ca3af" />
      <rect x="337" y="235" width="5" height="15" rx="2" fill="#9ca3af" />
      <rect x="316" y="178" width="5" height="12" rx="2" fill="#9ca3af" />
      <ellipse cx="318" cy="170" rx="8" ry="10" fill="#84cc16" />
    </svg>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Paid() {
  // ✅ useNavigate — bukan Navigate komponen, bukan Link
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isTertunda = searchParams.get("status") === "tertunda";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="flex items-center justify-center min-h-[calc(100vh-73px)] px-4 py-12">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm w-full max-w-lg p-10 flex flex-col items-center text-center">
          {/* Ilustrasi */}
          <div className="w-72 mb-6">
            {isTertunda ? <IllustrationTertunda /> : <IllustrationBerhasil />}
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            {isTertunda ? "Pembayaran Tertunda!" : "Pembayaran Berhasil!"}
          </h1>

          {/* Description */}
          <p className="text-sm text-gray-500 leading-relaxed mb-8 max-w-xs">
            Silakan cek email kamu untuk informasi lebih lanjut. Hubungi kami
            jika ada kendala.
          </p>

          {/* ✅ Pakai useNavigate ke /order */}
          <button
            onClick={() => navigate("/order")}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold text-sm px-10 py-3 rounded-full transition-colors"
          >
            Lihat Detail Pesanan
          </button>
        </div>
      </main>
    </div>
  );
}
