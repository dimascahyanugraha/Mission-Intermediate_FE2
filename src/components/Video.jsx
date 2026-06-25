import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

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

const rulesContent = {
  pretest: {
    title: "Aturan",
    paragraphs: [
      "Kerjakan pretest dengan sebaik mungkin untuk mengukur pemahaman awalmu terkait materi yang akan kamu pelajari",
    ],
    info: ["Syarat Nilai Kelulusan: -", "Durasi Ujian: 5 Menit"],
    note: "Jangan khawatir, total skor tidak akan memengaruhi kelulusan dan penilaian akhirmu dalam rangkaian kelas ini",
    button: "Mulai Pre-Test",
  },
  quiz: {
    title: "Aturan",
    paragraphs: [
      "Kerjakan quiz dengan sebaik mungkin untuk mengukur pemahaman terkait materi yang telah kamu pelajari",
    ],
    info: ["Syarat Nilai Kelulusan: 60%"],
    note: "Kerjakan dengan sebaik mungkin untuk mencapai skor minimal agar kamu dapat melanjutkan ke modul berikutnya",
    button: "Mulai Quiz",
  },
  final: {
    title: "Aturan",
    paragraphs: [
      "Kerjakan ujian akhir dengan sebaik mungkin untuk mengukur pemahamanmu terkait seluruh materi yang telah kamu pelajari",
    ],
    info: ["Syarat Nilai Kelulusan: 60%"],
    note: "Kerjakan dengan sebaik mungkin untuk mencapai skor minimal agar kamu bisa mendapatkan sertifikat kelulusan kelas",
    button: "Mulai Ujian Akhir",
  },
};

function RulesIllustration() {
  return (
    <div className="relative w-full aspect-[16/7] overflow-hidden">
      <svg
        viewBox="0 0 1056 420"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="1056" height="420" fill="#bfeaf0" />
        <rect y="330" width="1056" height="90" fill="#1ec9b7" />
        <ellipse cx="120" cy="330" rx="220" ry="130" fill="#5c8a3a" />
        <ellipse cx="900" cy="340" rx="200" ry="110" fill="#3f6b4a" />
        <rect x="60" y="40" width="20" height="220" fill="#c9622f" />
        <rect x="420" y="60" width="14" height="120" fill="#c9622f" />
        <path d="M780 170 L780 380" stroke="#c9622f" strokeWidth="6" />
        <path
          d="M780 170 C 700 230, 660 280, 600 330"
          stroke="#c9622f"
          strokeWidth="4"
          fill="none"
        />
        <path
          d="M780 170 C 860 230, 900 280, 960 330"
          stroke="#c9622f"
          strokeWidth="4"
          fill="none"
        />
        <path d="M600 200 L960 200 L780 170 Z" fill="#f6a623" />
        <circle cx="780" cy="170" r="8" fill="#c9622f" />
        <path d="M880 330 L900 290 L920 330 Z" fill="#fff" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <h2
          className="text-white font-extrabold text-6xl md:text-7xl tracking-wide"
          style={{
            WebkitTextStroke: "3px black",
            textShadow: "4px 4px 0 rgba(0,0,0,0.85)",
          }}
        >
          RULES
        </h2>
      </div>
    </div>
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

function StarRating({ rating }) {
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

export default function LearningPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeLesson, setActiveLesson] = useState(1);
  const [showProgress, setShowProgress] = useState(false);
  const [sections, setSections] = useState(lessonSections);

  const completed = 10;
  const totalLessons = 12;
  const percent = Math.round((completed / totalLessons) * 100);

  const toggleSection = (index) =>
    setSections((prev) =>
      prev.map((s, i) => (i === index ? { ...s, open: !s.open } : s)),
    );

  const currentLesson = sections
    .flatMap((s) => s.lessons)
    .find((l) => l.id === activeLesson);

  const isRulesType =
    currentLesson && ["pretest", "quiz", "final"].includes(currentLesson.type);

  // ── PERUBAHAN 3: deteksi lesson tipe "doc" (Rangkuman) ──
  const isDocType = currentLesson?.type === "doc";

  const rules = currentLesson ? rulesContent[currentLesson.type] : null;

  // ── PERUBAHAN 1: navigate ke QuizPage saat tombol mulai diklik ──
  const handleStartQuiz = () => {
    navigate(`/course/${id}/quiz/${activeLesson}`);
  };

  // ── PERUBAHAN 4: download rangkuman modul sebagai file .txt ──
  const handleDownloadRangkuman = () => {
    const judul = currentLesson?.title || "Rangkuman Modul";
    const content = `${judul}\n\nRangkuman ini berisi poin-poin penting dari materi yang telah kamu pelajari pada modul ini.`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${judul.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      {/* TOP BAR */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="px-6 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate(`/course/${id}`)}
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
                className={`w-3.5 h-3.5 text-gray-400 transition-transform ${
                  showProgress ? "rotate-180" : ""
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

      {/* MAIN CONTENT */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* LEFT - CONTENT AREA */}
        <div className="flex-1 bg-white">
          {isRulesType ? (
            <>
              <RulesIllustration />
              <div className="p-6">
                <h1 className="font-bold text-gray-900 mb-3">{rules.title}</h1>
                {rules.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-sm text-gray-500 leading-relaxed mb-3"
                  >
                    {p}
                  </p>
                ))}
                <div className="text-sm text-gray-500 mb-3">
                  {rules.info.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">
                  {rules.note}
                </p>
                {/* ── PERUBAHAN 2: tambah onClick ke handleStartQuiz ── */}
                <button
                  onClick={handleStartQuiz}
                  className="bg-green-500 hover:bg-green-400 text-white font-semibold text-sm px-6 py-2.5 rounded-lg transition-colors"
                >
                  {rules.button}
                </button>
              </div>
            </>
          ) : isDocType ? (
            /* ── PERUBAHAN 5: tampilan untuk lesson tipe "doc" (Rangkuman) ── */
            <>
              <div className="relative w-full aspect-video bg-gray-800 flex items-center justify-center">
                <button className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                  <svg
                    className="w-6 h-6 text-gray-800 ml-0.5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>

              <div className="p-6">
                <h1 className="font-bold text-gray-900 mb-1.5">
                  Download Rangkuman Modul
                </h1>
                <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                  Silakan download rangkuman modul dari materi yang telah kamu
                  pelajari
                </p>

                <button
                  onClick={handleDownloadRangkuman}
                  className="flex items-center gap-2.5 border border-green-500 text-green-600 text-sm font-semibold pl-2.5 pr-5 py-2 rounded-lg hover:bg-green-50 transition-colors"
                >
                  <span className="w-5 h-5 rounded-md bg-green-500 flex items-center justify-center shrink-0">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  Download Rangkuman
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="relative w-full aspect-video bg-gray-800 flex items-center justify-center">
                <button className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                  <svg
                    className="w-6 h-6 text-gray-800 ml-0.5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>

              <div className="p-6">
                <h1 className="font-bold text-gray-900 mb-1.5">
                  {currentLesson?.title ||
                    "Praktikkan Skill dengan Technical Book"}
                </h1>
                <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                  Pelajari dan praktikkan skill teknis dalam berbagai industri
                  dengan Technical Book Riselearn
                </p>

                <div className="flex items-center gap-2 mb-2">
                  <img
                    src="https://i.pravatar.cc/32?img=1"
                    alt="Jenna Ortega"
                    className="w-6 h-6 rounded-full object-cover"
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
                  <StarRating rating={3.5} />
                  <span className="text-xs text-gray-400 underline">
                    3.5 (86)
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* RIGHT - LESSON LIST */}
        <aside className="w-full lg:w-96 border-l border-gray-100 bg-white">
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
                    className={`w-4 h-4 text-gray-500 transition-transform ${
                      section.open ? "rotate-180" : ""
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

                {section.open && (
                  <div className="flex flex-col gap-2 mt-1">
                    {section.lessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLesson(lesson.id)}
                        className={`flex items-center gap-3 px-3.5 py-3 rounded-lg border text-left transition-colors ${
                          activeLesson === lesson.id
                            ? "bg-green-50 border-green-200"
                            : "border-gray-100 hover:bg-gray-50"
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
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <button className="w-full bg-yellow-400 hover:bg-yellow-300 text-white font-semibold text-sm py-3 rounded-lg mt-2 flex items-center justify-center gap-2 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Beri Review & Rating
            </button>
          </div>
        </aside>
      </div>

      {/* BOTTOM NAVIGATION */}
      <div className="flex">
        <button className="flex-1 bg-green-500 hover:bg-green-400 text-white text-sm font-medium py-4 px-6 flex items-center gap-2 transition-colors">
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
