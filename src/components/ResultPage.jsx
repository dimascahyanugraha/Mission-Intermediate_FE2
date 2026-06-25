import { useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";

// ─── Data modul (sama dengan QuizPage) ───────────────────────────────────────
const lessonSections = [
  {
    title: "Introduction to HR",
    open: false,
    lessons: [
      {
        id: 1,
        type: "pretest",
        title: "Pre-test: Introduction to HR",
        duration: "10 Pertanyaan",
        completed: false,
      },
      {
        id: 2,
        type: "video",
        title: "Video: Introduction to HR",
        duration: "12 Menit",
        completed: true,
      },
      {
        id: 3,
        type: "video",
        title: "Video: Introduction to HR",
        duration: "12 Menit",
        completed: true,
      },
      {
        id: 4,
        type: "video",
        title: "Video: Introduction to HR",
        duration: "12 Menit",
        completed: true,
      },
      {
        id: 5,
        type: "video",
        title: "Video: Introduction to HR",
        duration: "12 Menit",
        completed: true,
      },
      {
        id: 6,
        type: "doc",
        title: "Rangkuman: Introduction to HR",
        duration: "12 Menit",
        completed: true,
      },
      {
        id: 7,
        type: "quiz",
        title: "Quiz: Introduction to HR",
        duration: "10 Pertanyaan",
        completed: false,
      },
      {
        id: 13,
        type: "final",
        title: "Ujian Akhir: Introduction to HR",
        duration: "10 Pertanyaan",
        completed: false,
      },
    ],
  },
  {
    title: "Introduction to HR",
    open: true,
    lessons: [
      {
        id: 8,
        type: "video",
        title: "Video: Introduction to HR",
        duration: "12 Menit",
        completed: true,
      },
      {
        id: 9,
        type: "video",
        title: "Video: Introduction to HR",
        duration: "12 Menit",
        completed: true,
      },
      {
        id: 10,
        type: "video",
        title: "Video: Introduction to HR",
        duration: "12 Menit",
        completed: true,
      },
      {
        id: 11,
        type: "video",
        title: "Video: Introduction to HR",
        duration: "12 Menit",
        completed: true,
      },
      {
        id: 14,
        type: "doc",
        title: "Rangkuman: Introduction to HR",
        duration: "12 Menit",
        completed: true,
      },
      {
        id: 15,
        type: "quiz",
        title: "Quiz: Introduction to HR",
        duration: "10 Pertanyaan",
        completed: true,
      },
      {
        id: 16,
        type: "final",
        title: "Ujian Akhir: Introduction to HR",
        duration: "10 Pertanyaan",
        completed: false,
      },
    ],
  },
];

// ─── Icons ────────────────────────────────────────────────────────────────────
function CompletedCheck() {
  return (
    <span className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0">
      <svg
        className="w-3 h-3 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        viewBox="0 0 24 24"
      >
        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function LessonIcon({ type }) {
  if (type === "pretest" || type === "final") {
    return (
      <svg
        className="w-4 h-4 text-gray-400 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h6M8 12h8M14 16l2 2 3-4" />
      </svg>
    );
  }
  if (type === "video") {
    return (
      <svg
        className="w-4 h-4 text-gray-400 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M10 8.5l5 3.5-5 3.5v-7z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (type === "quiz") {
    return (
      <svg
        className="w-4 h-4 text-gray-400 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M9 9a3 3 0 116 0c0 2-3 2-3 4" />
        <circle cx="12" cy="17" r="0.5" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg
      className="w-4 h-4 text-gray-400 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </svg>
  );
}

// Bintang rating yang bisa diklik, dengan efek hover
function StarRating({ rating, onRate }) {
  const [hoverValue, setHoverValue] = useState(0);

  return (
    <div className="flex items-center justify-center gap-1.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= (hoverValue || rating);
        return (
          <button
            key={star}
            type="button"
            onClick={() => onRate(star)}
            onMouseEnter={() => setHoverValue(star)}
            onMouseLeave={() => setHoverValue(0)}
            aria-label={`Beri ${star} bintang`}
            className="p-0.5"
          >
            <svg
              className={`w-7 h-7 transition-colors ${
                filled ? "text-yellow-400" : "text-gray-200"
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}

// ─── Congrats Banner ──────────────────────────────────────────────────────────
function CongratsBanner() {
  return (
    <div className="relative w-full h-52 overflow-hidden bg-cyan-200 flex items-center justify-center">
      {/* Sky gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-300 to-cyan-100" />

      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-green-400 rounded-t-full" />

      {/* Water / pond */}
      <ellipse
        cx="50%"
        cy="75%"
        rx="22%"
        ry="8%"
        className="absolute"
        style={{ display: "block" }}
      />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-56 h-10 bg-cyan-400 rounded-full opacity-60" />

      {/* Trees left */}
      <div className="absolute bottom-10 left-6 flex gap-2">
        <div className="flex flex-col items-center">
          <div className="w-10 h-14 bg-green-600 rounded-full" />
          <div className="w-2 h-4 bg-amber-800" />
        </div>
        <div className="flex flex-col items-center mt-4">
          <div className="w-7 h-10 bg-green-700 rounded-full" />
          <div className="w-1.5 h-3 bg-amber-900" />
        </div>
      </div>

      {/* Trees right */}
      <div className="absolute bottom-10 right-6 flex gap-2">
        <div className="flex flex-col items-center mt-4">
          <div className="w-7 h-10 bg-green-700 rounded-full" />
          <div className="w-1.5 h-3 bg-amber-900" />
        </div>
        <div className="flex flex-col items-center">
          <div className="w-10 h-14 bg-green-600 rounded-full" />
          <div className="w-2 h-4 bg-amber-800" />
        </div>
      </div>

      {/* Building / tower center */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <div className="w-3 h-8 bg-blue-200 rounded-t" />
        <div className="w-10 h-16 bg-blue-100 border border-blue-200" />
      </div>

      {/* CONGRATS text */}
      <div className="relative z-10">
        <h1
          className="text-5xl font-black tracking-widest uppercase text-white"
          style={{
            WebkitTextStroke: "3px #1a1a1a",
            textShadow: "4px 4px 0 #1a1a1a, -1px -1px 0 #1a1a1a",
            letterSpacing: "0.08em",
          }}
        >
          CONGRATS
        </h1>
      </div>
    </div>
  );
}

// ─── Try Again Banner ─────────────────────────────────────────────────────────
function TryAgainBanner() {
  return (
    <div className="relative w-full h-52 overflow-hidden flex items-center justify-center">
      {/* Background gradient - warm sandy/sunset */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-100 to-orange-50" />

      {/* Sun */}
      <div className="absolute top-8 right-20 w-16 h-16 bg-white rounded-full opacity-90" />

      {/* Hills / mountains */}
      <div className="absolute bottom-0 left-0 right-0">
        {/* Back hill - dark brown */}
        <svg
          viewBox="0 0 800 120"
          className="w-full"
          preserveAspectRatio="none"
        >
          <ellipse cx="200" cy="120" rx="260" ry="100" fill="#78350f" />
          <ellipse cx="580" cy="120" rx="280" ry="90" fill="#92400e" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        {/* Front hill - orange */}
        <svg viewBox="0 0 800 80" className="w-full" preserveAspectRatio="none">
          <ellipse cx="400" cy="80" rx="420" ry="75" fill="#f97316" />
        </svg>
      </div>

      {/* TRY AGAIN text */}
      <div className="relative z-10">
        <h1
          className="text-5xl font-black tracking-widest uppercase text-white"
          style={{
            WebkitTextStroke: "3px #1a1a1a",
            textShadow: "4px 4px 0 #1a1a1a, -1px -1px 0 #1a1a1a",
            letterSpacing: "0.06em",
          }}
        >
          TRY AGAIN
        </h1>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ResultPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  // Data dari QuizPage via navigate state
  const {
    lessonType = "quiz",
    activeLessonId = null,
    score = 100,
    soal = 10,
    benar = 10,
    salah = 0,
    detailJawaban = [],
    tanggal = "23 September 2022, 10:20 AM",
  } = location.state || {};

  // Score < 60 → TRY AGAIN, >= 60 → CONGRATS
  const isFailed = score < 60;

  const [sections, setSections] = useState(lessonSections);
  const [showProgress, setShowProgress] = useState(false);

  // ── Review & Rating modal ──
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const completed = 16;
  const totalLessons = 16;
  const percent = Math.round((completed / totalLessons) * 100);
  const isModuleComplete = percent >= 100;

  const toggleSection = (index) =>
    setSections((prev) =>
      prev.map((s, i) => (i === index ? { ...s, open: !s.open } : s)),
    );

  // Buka modal Beri Review & Rating, reset state form-nya
  const handleOpenReviewModal = () => {
    setReviewSubmitted(false);
    setShowReviewModal(true);
  };

  // Kirim review (di sini cukup disimpan ke state lokal / console,
  // bisa dihubungkan ke API sesuai kebutuhan)
  const handleSubmitReview = () => {
    if (reviewRating === 0) return;
    console.log("Review terkirim:", {
      rating: reviewRating,
      review: reviewText,
    });
    setReviewSubmitted(true);
  };

  const handleCloseReviewModal = () => {
    setShowReviewModal(false);
    setReviewRating(0);
    setReviewText("");
    setReviewSubmitted(false);
  };

  // Label sesuai tipe
  const tanggalLabel =
    {
      pretest: "Tanggal Pretest:",
      quiz: "Tanggal Quiz:",
      final: "Tanggal Ujian Akhir:",
    }[lessonType] ?? "Tanggal Quiz:";

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      {/* ── MODAL BERI REVIEW & RATING ───────────────────────────────────── */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm mx-4 p-6">
            {reviewSubmitted ? (
              <div className="text-center py-4">
                <span className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-7 h-7 text-green-500"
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
                <h3 className="font-bold text-gray-900 text-base mb-1">
                  Terima Kasih!
                </h3>
                <p className="text-sm text-gray-500 mb-5">
                  Review dan ratingmu sudah kami terima.
                </p>
                <button
                  onClick={handleCloseReviewModal}
                  className="w-full py-2.5 rounded-lg bg-green-500 hover:bg-green-400 text-white text-sm font-semibold transition-colors"
                >
                  Tutup
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-bold text-gray-900 text-base text-center mb-1">
                  Tulis Review Terbaikmu!
                </h3>
                <p className="text-sm text-gray-500 text-center mb-4">
                  Bagaimana pengalamanmu mengikuti kelas ini?
                </p>

                <StarRating rating={reviewRating} onRate={setReviewRating} />

                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Masukkan Review"
                  rows={3}
                  className="w-full mt-4 mb-5 px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-700 placeholder-gray-400 resize-none focus:outline-none focus:border-green-400"
                />

                <div className="flex gap-3">
                  <button
                    onClick={handleCloseReviewModal}
                    className="flex-1 py-2.5 rounded-lg border border-green-500 text-green-600 text-sm font-semibold hover:bg-green-50 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleSubmitReview}
                    disabled={reviewRating === 0}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      reviewRating === 0
                        ? "bg-gray-200 text-white cursor-not-allowed"
                        : "bg-green-500 hover:bg-green-400 text-white"
                    }`}
                  >
                    Selesai
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── TOP BAR ──────────────────────────────────────────────────────── */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="px-6 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate(`/course/${id}/learn`)}
            className="flex items-center gap-3 text-sm font-medium text-gray-700 hover:text-gray-900"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M15 18l-6-6 6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Foundations of User Experience Design
          </button>

          <div className="flex items-center gap-4 relative">
            {isModuleComplete ? (
              <button
                onClick={() => setShowProgress(!showProgress)}
                className="flex items-center gap-1.5 border border-green-500 text-green-600 text-sm font-semibold pl-3 pr-3 py-1.5 rounded-full hover:bg-green-50 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="8" r="5" />
                  <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" />
                </svg>
                Ambil Sertifikat
                <svg
                  className={`w-3.5 h-3.5 transition-transform ${showProgress ? "rotate-180" : ""}`}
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
            ) : (
              <button
                onClick={() => setShowProgress(!showProgress)}
                className="flex items-center gap-2"
              >
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 rounded-full"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-green-600">
                  {completed}/{totalLessons}
                </span>
                <svg
                  className={`w-3.5 h-3.5 text-gray-400 transition-transform ${showProgress ? "rotate-180" : ""}`}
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
            )}

            {showProgress && (
              <div className="absolute right-16 top-12 w-72 bg-white border border-gray-100 rounded-xl shadow-lg p-5 z-50">
                {isModuleComplete ? (
                  <>
                    <p className="font-bold text-gray-900 text-sm mb-2">
                      Modul sudah selesai
                    </p>
                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                      {completed} dari {totalLessons} modul telah selesai,
                      silahkan download sertifikat
                    </p>
                    <button
                      onClick={() => navigate(`/course/${id}/sertifikat`)}
                      className="w-full bg-green-500 hover:bg-green-400 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors"
                    >
                      Ambil Sertifikat
                    </button>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-gray-900 text-sm mb-2">
                      {percent}% Modul Telah Selesai
                    </p>
                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                      Selesaikan Semua Modul Untuk Mendapatkan Sertifikat
                    </p>
                    <button
                      disabled
                      className="w-full bg-gray-200 text-white text-sm font-semibold py-2.5 rounded-lg cursor-not-allowed"
                    >
                      Ambil Sertifikat
                    </button>
                  </>
                )}
              </div>
            )}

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

      {/* ── MAIN ─────────────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* LEFT CONTENT */}
        <main className="flex-1 bg-white">
          {/* Banner — kondisional */}
          {isFailed ? <TryAgainBanner /> : <CongratsBanner />}

          {/* Result content */}
          <div className="p-6 max-w-xl">
            {/* Tanggal */}
            <p className="font-bold text-gray-900 text-sm mb-0.5">
              {tanggalLabel}
            </p>
            <p className="text-xs text-gray-500 mb-4">{tanggal}</p>

            {/* Score table */}
            {/* Score table */}
            <div className="flex gap-0 mb-6 border border-gray-200 rounded-xl overflow-hidden">
              <div
                className={`${isFailed ? "bg-red-400" : "bg-yellow-400"} px-6 py-4 flex flex-col justify-center min-w-[90px]`}
              >
                <p className="text-xs text-green-100 font-medium mb-1">Nilai</p>
                <p className="text-3xl font-black text-white">{score}</p>
              </div>

              <div className="border-l border-gray-200" />

              <div className="px-6 py-4 flex flex-col justify-center border-r border-gray-100">
                <p className="text-xs text-gray-400 mb-1">Soal</p>
                <p className="text-xl font-bold text-gray-800">{soal}</p>
              </div>

              <div className="px-6 py-4 flex flex-col justify-center border-r border-gray-100">
                <p className="text-xs text-gray-400 mb-1">Benar</p>
                <p className="text-xl font-bold text-gray-800 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                    <svg
                      className="w-2.5 h-2.5 text-white"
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
                  {benar}
                </p>
              </div>

              <div className="px-6 py-4 flex flex-col justify-center">
                <p className="text-xs text-gray-400 mb-1">Salah</p>
                <p className="text-xl font-bold text-gray-800 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center shrink-0">
                    <svg
                      className="w-2.5 h-2.5 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M6 6l12 12M18 6L6 18"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {salah}
                </p>
              </div>
            </div>

            {/* Review Jawaban */}
            <div className="mt-6">
              <h3 className="font-bold text-gray-900 mb-4">Review Jawaban</h3>

              <div className="space-y-4">
                {detailJawaban.map((item) => (
                  <div
                    key={item.id}
                    className={`border rounded-xl p-4 ${
                      item.isCorrect
                        ? "border-green-200 bg-green-50"
                        : "border-red-200 bg-red-50"
                    }`}
                  >
                    <p className="font-semibold text-gray-800 mb-2">
                      Soal {item.id}
                    </p>

                    <p className="text-sm text-gray-600 mb-3">{item.body}</p>

                    <div className="space-y-1 text-sm">
                      <p>
                        <span className="font-semibold">Jawaban Anda:</span>{" "}
                        <span
                          className={
                            item.isCorrect ? "text-green-600" : "text-red-600"
                          }
                        >
                          {item.options[item.userAnswer]}
                        </span>
                      </p>

                      {!item.isCorrect && (
                        <p>
                          <span className="font-semibold">Jawaban Benar:</span>{" "}
                          <span className="text-green-600">
                            {item.options[item.correctAnswer]}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Selesai section */}
            {isFailed ? (
              <>
                <h3 className="font-bold text-gray-900 text-base mb-1">
                  Sedikit Lagi!
                </h3>
                <p className="text-sm text-gray-500 mb-1">
                  Kamu sudah menyelesaikan quiz dengan baik namun nilaimu belum
                  cukup untuk melanjutkan materi.
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  Pelajari kembali modul sebelumnya dan kerjakan kembali quiz
                  ini!
                </p>
                <button
                  onClick={() => navigate(-1)}
                  className="flex items-center gap-2 border border-green-500 text-green-600 text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-green-50 transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <polyline points="1 4 1 10 7 10" />
                    <path d="M3.51 15a9 9 0 1 0 .49-3.5" />
                  </svg>
                  Ulangi Quiz
                </button>
              </>
            ) : (
              <>
                <h3 className="font-bold text-gray-900 text-base mb-1">
                  Selesai!
                </h3>
                <p className="text-sm text-gray-500 mb-1">
                  Pretest sudah selesai dan kami sudah mengetahui progresmu.
                </p>
                <p className="text-sm text-gray-500">Saatnya memulai kelas!</p>
              </>
            )}
          </div>
        </main>

        {/* RIGHT SIDEBAR – daftar modul */}
        <aside className="w-full lg:w-80 border-l border-gray-100 bg-white">
          <div className="p-4">
            <h2 className="font-bold text-gray-900 mb-3">Daftar Modul</h2>

            {sections.map((section, sIndex) => (
              <div key={sIndex} className="mb-3">
                <button
                  onClick={() => toggleSection(sIndex)}
                  className="w-full flex items-center justify-between py-2"
                >
                  <span className="font-bold text-gray-900 text-sm">
                    {section.title}
                  </span>
                  <svg
                    className={`w-4 h-4 text-gray-500 transition-transform ${section.open ? "rotate-180" : ""}`}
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

                {section.open && (
                  <div className="flex flex-col gap-2 mt-1">
                    {section.lessons.map((lesson) => (
                      <div
                        key={lesson.id}
                        className={`flex items-center gap-3 px-3.5 py-3 rounded-lg border text-left
                          ${
                            lesson.id === activeLessonId
                              ? "bg-green-50 border-green-200"
                              : "border-gray-100"
                          }`}
                      >
                        {lesson.completed ? (
                          <CompletedCheck />
                        ) : (
                          <LessonIcon type={lesson.type} />
                        )}
                        <div>
                          <p className="text-sm text-gray-700 leading-tight">
                            {lesson.title}
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">
                            {lesson.duration}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <button
              onClick={handleOpenReviewModal}
              className="w-full bg-yellow-400 hover:bg-yellow-300 text-white font-semibold text-sm py-3 rounded-lg mt-2 flex items-center justify-center gap-2 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Beri Review &amp; Rating
            </button>
          </div>
        </aside>
      </div>

      {/* ── BOTTOM NAV ───────────────────────────────────────────────────── */}
      <div className="flex">
        <button
          onClick={() => navigate(`/course/${id}/learn`)}
          className="flex-1 bg-green-500 hover:bg-green-400 text-white text-sm font-medium py-4 px-6 flex items-center gap-2 transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              d="M15 18l-6-6 6-6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Foundations of User Experience Design
        </button>
        <button
          onClick={() => navigate(`/course/${id}/learn`)}
          className="flex-1 bg-green-500 hover:bg-green-400 text-white text-sm font-medium py-4 px-6 flex items-center justify-end gap-2 transition-colors"
        >
          Foundations of User Experience Design
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              d="M9 18l6-6-6-6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
