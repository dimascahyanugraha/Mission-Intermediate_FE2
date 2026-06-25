import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

// ─── Data ────────────────────────────────────────────────────────────────────

const lessonSections = [
  {
    title: "Introduction to HR",
    open: true,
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
    open: false,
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
        type: "doc",
        title: "Rangkuman: Introduction to HR",
        duration: "12 Menit",
        completed: true,
      },
      {
        id: 12,
        type: "quiz",
        title: "Quiz: Introduction to HR",
        duration: "10 Pertanyaan",
        completed: true,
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
];

const sampleQuestions = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  question: `Pertanyaan ${i + 1}`,
  body: "Memikirkan dan mengantisipasi secara teliti adanya user secara tidak sengaja mengutak-atik konfigurasi, namun dapat diatasi dengan membuat default yang mengurangi kepanikan pada user adalah pengertian dari ...",
  options: [
    "Memikirkan tentang default *",
    "Mempertimbangkan page layout berdasarkan suatu tujuan tertentu",
    "Memastikan bahwa sistem berjalan sesuai dengan apa yang terjadi saat itu juga",
    "Menciptakan konsistensi dan menggunakan elemen UI umum",
  ],
  correctIndex: 0,
}));

// ─── Sub-components ──────────────────────────────────────────────────────────

function CompletedCheck() {
  return (
    <span className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center shrink-0">
      <svg
        className="w-2.5 h-2.5 text-white"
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

// ─── Main Component ───────────────────────────────────────────────────────────

export default function QuizPage() {
  // lessonId = id lesson yang dikerjakan (dari LearningPage via navigate)
  const { id, lessonId } = useParams();
  const navigate = useNavigate();

  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showProgress, setShowProgress] = useState(false);
  const [sections, setSections] = useState(lessonSections);
  const [showModal, setShowModal] = useState(false);

  // ── Review & Rating modal ──
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Tentukan tipe lesson dari URL untuk label modal & hint
  const activeLessonIdNum = lessonId ? parseInt(lessonId) : null;
  const allLessons = lessonSections.flatMap((s) => s.lessons);
  const currentLessonType =
    allLessons.find((l) => l.id === activeLessonIdNum)?.type ?? "quiz";
  const modalLabels = {
    pretest: {
      title: "Selesaikan Pretest",
      body: "Apakah kamu yakin untuk menyelesaikan pretest ini?",
    },
    quiz: {
      title: "Selesaikan Quiz",
      body: "Apakah kamu yakin untuk menyelesaikan quiz ini?",
    },
    final: {
      title: "Selesaikan Ujian Akhir",
      body: "Apakah kamu yakin untuk menyelesaikan ujian akhir ini?",
    },
  };
  const modal = modalLabels[currentLessonType] ?? modalLabels.quiz;
  const hintLabels = {
    pretest: "Selesaikan semua soal untuk mengakhiri pretest",
    quiz: "Selesaikan semua soal untuk mengakhiri quiz",
    final: "Selesaikan semua soal untuk mengakhiri ujian akhir",
  };
  const hintText = hintLabels[currentLessonType] ?? hintLabels.quiz;

  const completed = 10;
  const totalLessons = 12;
  const percent = Math.round((completed / totalLessons) * 100);

  const question = sampleQuestions[currentQ];
  const isFirst = currentQ === 0;
  const isLast = currentQ === sampleQuestions.length - 1;
  const selected = answers[question.id] ?? null;
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === sampleQuestions.length;

  const handleAnswer = (optIdx) =>
    setAnswers((prev) => ({ ...prev, [question.id]: optIdx }));

  const toggleSection = (index) =>
    setSections((prev) =>
      prev.map((s, i) => (i === index ? { ...s, open: !s.open } : s)),
    );

  const getQStatus = (q) => {
    if (q.id === question.id) return "current";
    if (answers[q.id] !== undefined) return "answered";
    return "unanswered";
  };

  // Submit → buka modal konfirmasi
  const handleSubmit = () => setShowModal(true);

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

  // Konfirmasi selesai → navigasi ke LearningPage
  const handleConfirmSelesai = () => {
    setShowModal(false);

    // Hitung hasil
    const totalSoal = sampleQuestions.length;

    const detailJawaban = sampleQuestions.map((q) => ({
      id: q.id,
      question: q.question,
      body: q.body,
      userAnswer: answers[q.id],
      correctAnswer: q.correctIndex,
      isCorrect: answers[q.id] === q.correctIndex,
      options: q.options,
    }));

    const benarCount = detailJawaban.filter((item) => item.isCorrect).length;

    const salahCount = totalSoal - benarCount;

    const nilaiScore = Math.round((benarCount / totalSoal) * 100);

    // Navigasi ke halaman hasil, kirim data via state
    navigate(`/course/${id}/quiz-result`, {
      state: {
        lessonType: currentLessonType,
        activeLessonId: activeLessonIdNum,
        score: nilaiScore,
        soal: totalSoal,
        benar: benarCount,
        salah: salahCount,
        detailJawaban,
        tanggal: new Date().toLocaleString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      {/* ── MODAL KONFIRMASI ────────────────────────────────────────────── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm mx-4 overflow-hidden border-2 border-blue-200">
            {/* Ilustrasi */}
            <div className="bg-gray-50 flex items-center justify-center py-8 px-6">
              <svg viewBox="0 0 220 160" className="w-48 h-32">
                {/* Meja */}
                <rect
                  x="40"
                  y="110"
                  width="140"
                  height="8"
                  rx="4"
                  fill="#e5e7eb"
                />
                <rect
                  x="50"
                  y="118"
                  width="10"
                  height="20"
                  rx="2"
                  fill="#d1d5db"
                />
                <rect
                  x="160"
                  y="118"
                  width="10"
                  height="20"
                  rx="2"
                  fill="#d1d5db"
                />
                {/* Laptop */}
                <rect
                  x="80"
                  y="80"
                  width="60"
                  height="38"
                  rx="3"
                  fill="#374151"
                />
                <rect
                  x="83"
                  y="83"
                  width="54"
                  height="32"
                  rx="2"
                  fill="#60a5fa"
                />
                <rect
                  x="72"
                  y="118"
                  width="76"
                  height="5"
                  rx="2"
                  fill="#6b7280"
                />
                {/* Tanaman */}
                <rect
                  x="162"
                  y="90"
                  width="6"
                  height="28"
                  rx="2"
                  fill="#a16207"
                />
                <ellipse cx="165" cy="85" rx="14" ry="16" fill="#22c55e" />
                <ellipse cx="158" cy="92" rx="9" ry="11" fill="#16a34a" />
                {/* Orang kiri - berdiri */}
                <circle cx="75" cy="52" r="14" fill="#fcd34d" />
                <rect
                  x="63"
                  y="66"
                  width="24"
                  height="38"
                  rx="5"
                  fill="#f59e0b"
                />
                <rect
                  x="55"
                  y="68"
                  width="10"
                  height="28"
                  rx="4"
                  fill="#f59e0b"
                />
                <rect
                  x="77"
                  y="68"
                  width="10"
                  height="28"
                  rx="4"
                  fill="#f59e0b"
                />
                <rect
                  x="65"
                  y="100"
                  width="10"
                  height="18"
                  rx="4"
                  fill="#92400e"
                />
                <rect
                  x="77"
                  y="100"
                  width="10"
                  height="18"
                  rx="4"
                  fill="#92400e"
                />
                {/* Orang kanan - duduk */}
                <circle cx="148" cy="55" r="13" fill="#a78bfa" />
                <rect
                  x="137"
                  y="68"
                  width="22"
                  height="30"
                  rx="5"
                  fill="#7c3aed"
                />
                <rect
                  x="128"
                  y="70"
                  width="10"
                  height="24"
                  rx="4"
                  fill="#7c3aed"
                />
                <rect
                  x="159"
                  y="70"
                  width="10"
                  height="24"
                  rx="4"
                  fill="#7c3aed"
                />
                <rect
                  x="139"
                  y="95"
                  width="10"
                  height="16"
                  rx="4"
                  fill="#4c1d95"
                />
                <rect
                  x="151"
                  y="95"
                  width="10"
                  height="16"
                  rx="4"
                  fill="#4c1d95"
                />
              </svg>
            </div>
            {/* Konten */}
            <div className="px-6 py-5 text-center">
              <h3 className="font-bold text-gray-900 text-base mb-1">
                {modal.title}
              </h3>
              <p className="text-sm text-gray-500 mb-5">{modal.body}</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 rounded-lg border border-green-500 text-green-600 text-sm font-semibold hover:bg-green-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  onClick={handleConfirmSelesai}
                  className="flex-1 py-2.5 rounded-lg bg-green-500 hover:bg-green-400 text-white text-sm font-semibold transition-colors"
                >
                  Selesai
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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

      {/* ── TOP BAR ─────────────────────────────────────────────────────── */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="px-6 py-3 flex items-center justify-between">
          {/* ← Kembali ke LearningPage */}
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

            {showProgress && (
              <div className="absolute right-24 top-12 w-64 bg-white border border-gray-100 rounded-xl shadow-lg p-5 z-50">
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
              </div>
            )}

            <Link to="/profile">
              <img
                src="https://i.pravatar.cc/40?img=47"
                alt="avatar"
                className="w-9 h-9 rounded-full object-cover"
              />
            </Link>
          </div>
        </div>
      </header>

      {/* ── MAIN ────────────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* LEFT SIDEBAR – nomor soal */}
        <aside className="w-full lg:w-48 bg-white border-r border-gray-100 p-4 shrink-0">
          <p className="font-bold text-gray-900 text-sm mb-3">List Soal</p>

          <div className="grid grid-cols-5 gap-1.5 mb-4">
            {sampleQuestions.map((q) => {
              const status = getQStatus(q);
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQ(q.id - 1)}
                  className={`
                    w-full aspect-square rounded-md text-xs font-semibold border transition-colors
                    ${
                      status === "current"
                        ? "bg-white border-orange-400 text-orange-500"
                        : status === "answered"
                          ? "bg-yellow-400 border-yellow-400 text-white"
                          : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                    }
                  `}
                >
                  {q.id}
                </button>
              );
            })}
          </div>

          {!allAnswered && (
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-2.5">
              <p className="text-xs text-blue-600 leading-snug">{hintText}</p>
            </div>
          )}
        </aside>

        {/* CENTER – konten soal */}
        <main className="flex-1 bg-white p-8">
          <h2 className="font-bold text-gray-900 text-base mb-3">
            {question.question}
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed mb-6">
            {question.body}
          </p>

          <div className="flex flex-col gap-3">
            {question.options.map((opt, idx) => {
              const isSelected = selected === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg border text-left text-sm transition-colors
                    ${
                      isSelected
                        ? "border-green-400 bg-green-50 text-gray-800"
                        : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                    }
                  `}
                >
                  <span
                    className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${isSelected ? "border-green-500" : "border-gray-300"}`}
                  >
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-green-500" />
                    )}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Prev / Next / Submit */}
          <div className="flex gap-3 mt-8">
            <button
              onClick={() => setCurrentQ((q) => Math.max(0, q - 1))}
              disabled={isFirst}
              className={`
                flex items-center gap-2 px-5 py-2.5 rounded-lg border text-sm font-medium transition-colors
                ${isFirst ? "border-gray-200 text-gray-300 cursor-not-allowed" : "border-gray-300 text-gray-600 hover:bg-gray-50"}
              `}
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
              Sebelumnya
            </button>

            {isLast ? (
              /* Soal terakhir → tombol Submit (kuning) */
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-white text-sm font-semibold transition-colors"
              >
                Submit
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
            ) : (
              <button
                onClick={() =>
                  setCurrentQ((q) =>
                    Math.min(sampleQuestions.length - 1, q + 1),
                  )
                }
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-green-500 hover:bg-green-400 text-white text-sm font-semibold transition-colors"
              >
                Selanjutnya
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
                        className={`
                          flex items-center gap-3 px-3.5 py-3 rounded-lg border text-left
                          ${
                            lesson.id === activeLessonIdNum
                              ? "bg-green-50 border-green-200"
                              : "border-gray-100"
                          }
                        `}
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

      {/* ── BOTTOM NAV ──────────────────────────────────────────────────── */}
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
        <button className="flex-1 bg-green-500 hover:bg-green-400 text-white text-sm font-medium py-4 px-6 flex items-center justify-end gap-2 transition-colors">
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
