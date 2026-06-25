import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const relatedCourses = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1488998527040-85054a85150e?w=400&h=220&fit=crop",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di",
    company: "Gojek",
    avatar: "https://i.pravatar.cc/32?img=7",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=220&fit=crop",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di",
    company: "Gojek",
    avatar: "https://i.pravatar.cc/32?img=9",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=220&fit=crop",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di",
    company: "Gojek",
    avatar: "https://i.pravatar.cc/32?img=8",
    rating: 2.5,
    reviews: 86,
    price: "Rp 300K",
  },
];

const curriculum = [
  {
    title: "Introduction to Course 1: Foundations of User Experience Design",
    open: true,
    lessons: [
      { title: "The basics of user experience design", duration: "12 Menit" },
      { title: "Jobs in the field of user experience", duration: "12 Menit" },
      { title: "The product development life cycle", duration: "12 Menit" },
    ],
  },
  {
    title: "Universal design, inclusive design, and equity-focused design",
    open: false,
    lessons: [],
  },
  {
    title: "Introduction to design sprints",
    open: false,
    lessons: [],
  },
  {
    title: "Introduction to UX research",
    open: false,
    lessons: [],
  },
];

const tutors = [
  {
    name: "Gregorius Edrik Lawanto",
    role: "Senior Talent Acquisition di",
    company: "WingsGroup",
    avatar: "https://i.pravatar.cc/40?img=15",
    bio: "Berkarier di bidang HR selama lebih dari 3 tahun. Saat ini bekerja sebagai Senior Talent Acquisition Specialist di Wings Group Indonesia (Sayap Mas Utama) selama hampir 1 tahun.",
  },
  {
    name: "Gregorius Edrik Lawanto",
    role: "Senior Talent Acquisition di",
    company: "WingsGroup",
    avatar: "https://i.pravatar.cc/40?img=15",
    bio: "Berkarier di bidang HR selama lebih dari 3 tahun. Saat ini bekerja sebagai Senior Talent Acquisition Specialist di Wings Group Indonesia (Sayap Mas Utama) selama hampir 1 tahun.",
  },
];

const reviews = [
  {
    name: "Gregorius Edrik Lawanto",
    role: "Alumni Batch 2",
    avatar: "https://i.pravatar.cc/40?img=15",
    bio: "Berkarier di bidang HR selama lebih dari 3 tahun. Saat ini bekerja sebagai Senior Talent Acquisition Specialist di Wings Group Indonesia (Sayap Mas Utama) selama hampir 1 tahun.",
    rating: 3.5,
  },
  {
    name: "Gregorius Edrik Lawanto",
    role: "Alumni Batch 4",
    avatar: "https://i.pravatar.cc/40?img=15",
    bio: "Berkarier di bidang HR selama lebih dari 3 tahun. Saat ini bekerja sebagai Senior Talent Acquisition Specialist di Wings Group Indonesia (Sayap Mas Utama) selama hampir 1 tahun.",
    rating: 3.5,
  },
];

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

function CurriculumSection({ section }) {
  const [open, setOpen] = useState(section.open);
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left"
      >
        <span className="text-green-600 font-semibold text-sm">
          {section.title}
        </span>
        <svg
          className={`w-4 h-4 text-green-600 shrink-0 ml-3 transition-transform ${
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
      {open && section.lessons.length > 0 && (
        <div className="pb-4 flex flex-col gap-3">
          {section.lessons.map((lesson) => (
            <div
              key={lesson.title}
              className="border border-gray-100 rounded-lg px-4 py-3 flex items-center justify-between"
            >
              <span className="text-sm text-gray-700">{lesson.title}</span>
              <div className="flex items-center gap-4 text-xs text-gray-400 shrink-0">
                <span className="flex items-center gap-1">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path
                      d="M10 8l6 4-6 4V8z"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                  Video
                </span>
                <span className="flex items-center gap-1">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path
                      d="M12 7v5l3 3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {lesson.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-6 pb-16">
        {/* BREADCRUMB */}
        <div className="text-sm text-gray-500 mb-4">
          <Link to="/" className="hover:text-green-600">
            Beranda
          </Link>{" "}
          / <span>Desain</span> /{" "}
          <span className="text-gray-700">
            Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product
            Manager.
          </span>
        </div>

        {/* HERO */}
        <section
          className="relative rounded-2xl overflow-hidden flex flex-col justify-center px-8 py-14 mb-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1400&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "320px",
          }}
        >
          <h1 className="text-white font-extrabold text-2xl md:text-3xl leading-tight max-w-2xl mb-3">
            Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product
            Manager.
          </h1>
          <p className="text-gray-200 text-sm max-w-md mb-4 leading-relaxed">
            Belajar bersama tutor profesional di Video Course. Kapanpun, di
            manapun.
          </p>
          <div className="flex items-center gap-2">
            <StarRating rating={3.5} />
            <span className="text-xs text-gray-200 underline">3.5 (86)</span>
          </div>
        </section>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT COLUMN */}
          <div className="flex-1 flex flex-col gap-8">
            {/* DESKRIPSI */}
            <section className="border border-gray-100 rounded-xl p-6">
              <h2 className="font-bold text-gray-900 mb-4">Deskripsi</h2>
              <p className="text-sm text-gray-500 leading-relaxed">
                Foundations of User Experience (UX) Design adalah yang pertama
                dari rangkaian tujuh kursus yang akan membekali Anda dengan
                keterampilan yang dibutuhkan untuk melamar pekerjaan tingkat
                pemula dalam desain pengalaman pengguna. Desainer UX fokus pada
                interaksi yang dilakukan orang dengan produk seperti situs web,
                aplikasi seluler, dan objek fisik. Desainer UX membuat interaksi
                sehari-hari itu dapat digunakan, menyenangkan, dan dapat
                diakses. Peran seorang desainer UX tingkat pemula mungkin
                termasuk berempati dengan pengguna, menentukan poin rasa sakit
                mereka, memunculkan ide untuk solusi desain, membuat wireframe,
                prototipe, dan maket, dan menguji desain untuk mendapatkan umpan
                balik.
              </p>
            </section>

            {/* TUTOR */}
            <section className="border border-gray-100 rounded-xl p-6">
              <h2 className="font-bold text-gray-900 mb-4">
                Belajar bersama Tutor Profesional
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tutors.map((tutor, i) => (
                  <div
                    key={i}
                    className="border border-gray-100 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={tutor.avatar}
                        alt={tutor.name}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {tutor.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          {tutor.role}{" "}
                          <span className="font-semibold text-gray-600">
                            {tutor.company}
                          </span>
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {tutor.bio}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* KURIKULUM */}
            <section className="border border-gray-100 rounded-xl p-6">
              <h2 className="font-bold text-gray-900 mb-2">
                Kamu akan Mempelajari
              </h2>
              <div>
                {curriculum.map((section) => (
                  <CurriculumSection key={section.title} section={section} />
                ))}
              </div>
            </section>

            {/* RATING & REVIEW */}
            <section className="border border-gray-100 rounded-xl p-6">
              <h2 className="font-bold text-gray-900 mb-4">
                Rating dan Review
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {reviews.map((review, i) => (
                  <div
                    key={i}
                    className="border border-gray-100 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {review.name}
                        </p>
                        <p className="text-xs text-gray-400">{review.role}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed mb-3">
                      {review.bio}
                    </p>
                    <div className="flex items-center gap-2">
                      <StarRating rating={review.rating} />
                      <span className="text-xs text-gray-400">
                        {review.rating}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN - STICKY PURCHASE CARD */}
          <aside className="w-full lg:w-80 shrink-0">
            <div className="border border-gray-100 rounded-xl p-6 lg:sticky lg:top-24">
              <h3 className="font-bold text-gray-900 leading-snug mb-4">
                Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product
                Manager.
              </h3>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-green-600 font-bold text-xl">
                  Rp 250K
                </span>
                <span className="text-gray-400 line-through text-sm">
                  Rp 500K
                </span>
                <span className="bg-yellow-400 text-white text-xs font-semibold px-2 py-0.5 rounded-md">
                  Diskon 50%
                </span>
              </div>
              <p className="text-blue-500 text-xs mb-4">
                Penawaran spesial tersisa 2 hari lagi!
              </p>
              <button
                className="w-full bg-green-500 hover:bg-green-400 text-white font-semibold text-sm py-3 rounded-lg transition-colors mb-6"
                onClick={() => navigate("/methodpayment")}
              >
                Beli Sekarang
              </button>

              <h4 className="text-sm font-semibold text-gray-800 mb-3">
                Kelas Ini Sudah Termasuk
              </h4>
              <div className="grid grid-cols-2 gap-y-3 text-sm text-gray-600 mb-6">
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

        {/* RELATED COURSES */}
        <section className="mt-14">
          <h2 className="text-gray-900 font-bold text-xl mb-1">
            Video Pembelajaran Terkait Lainnya
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            Ekspansi Pengetahuan Anda dengan Rekomendasi Spesial Kami!
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedCourses.map((course) => (
              <div
                key={course.id}
                onClick={() => navigate(`/course/${course.id}`)}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 cursor-pointer"
              >
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 text-sm mb-1 leading-tight">
                    {course.title}
                  </h3>
                  <p className="text-gray-400 text-xs mb-3 leading-relaxed line-clamp-2">
                    {course.description}
                  </p>
                  <div className="flex items-center gap-2 mb-3">
                    <img
                      src={course.avatar}
                      alt={course.instructor}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-xs font-semibold text-gray-800 leading-none">
                        {course.instructor}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {course.role}{" "}
                        <span className="font-semibold text-gray-600">
                          {course.company}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <StarRating rating={course.rating} />
                      <span className="text-[10px] text-gray-400 underline">
                        {course.rating} ({course.reviews})
                      </span>
                    </div>
                    <span className="text-green-600 font-bold text-sm">
                      {course.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
