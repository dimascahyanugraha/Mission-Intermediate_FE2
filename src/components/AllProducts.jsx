import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logoVideoBelajar from "../assets/logo_video_belajar.png";

const categories = [
  "Semua Kelas",
  "Pemasaran",
  "Desain",
  "Pengembangan Diri",
  "Bisnis",
];

const filterBidangStudi = [
  "Pemasaran",
  "Digital & Teknologi",
  "Pengembangan Diri",
  "Bisnis Manajemen",
];

const filterHarga = [
  "Pemasaran",
  "Digital & Teknologi",
  "Pengembangan Diri",
  "Bisnis Manajemen",
];

const filterDurasi = ["Kurang dari 4 Jam", "4 - 8 Jam", "Lebih dari 8 Jam"];

const sortOptions = [
  "Harga Rendah",
  "Harga Tinggi",
  "A to Z",
  "Z to A",
  "Rating Tertinggi",
  "Rating Terendah",
];

const courses = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=220&fit=crop",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di",
    company: "Gojek",
    avatar: "https://i.pravatar.cc/32?img=1",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=220&fit=crop",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di",
    company: "Gojek",
    avatar: "https://i.pravatar.cc/32?img=2",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
    originalPrice: "Rp 300K",
    discountedPrice: "Rp 100K",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=220&fit=crop",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di",
    company: "Gojek",
    avatar: "https://i.pravatar.cc/32?img=3",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&h=220&fit=crop",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di",
    company: "Gojek",
    avatar: "https://i.pravatar.cc/32?img=4",
    rating: 3.5,
    reviews: 86,
    price: "Rp 100K",
    originalPrice: "Rp 300K",
    discountedPrice: "Rp 100K",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=220&fit=crop",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di",
    company: "Gojek",
    avatar: "https://i.pravatar.cc/32?img=5",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=220&fit=crop",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di",
    company: "Gojek",
    avatar: "https://i.pravatar.cc/32?img=6",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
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

function CourseCard({ course }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-40 object-cover"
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
          {course.originalPrice ? (
            <div className="flex items-center gap-1.5">
              <span className="text-red-400 line-through text-[10px]">
                {course.originalPrice}
              </span>
              <span className="text-green-600 font-bold text-sm">
                {course.discountedPrice}
              </span>
            </div>
          ) : (
            <span className="text-green-600 font-bold text-sm">
              {course.price}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ icon, title, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border border-gray-100 rounded-xl p-4 mb-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between mb-1"
      >
        <span className="flex items-center gap-2 text-green-600 font-semibold text-sm">
          {icon}
          {title}
        </span>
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
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

export default function AllProducts() {
  const [activeCategory, setActiveCategory] = useState("Semua Kelas");
  const [email, setEmail] = useState("");
  const [sortOpen, setSortOpen] = useState(false);
  const [sortValue, setSortValue] = useState("Urutkan");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const totalPages = 6;

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* HEADER */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <img src={logoVideoBelajar} alt="videobelajar" className="h-8" />
          <div className="flex items-center gap-4">
            <span
              className="text-sm text-gray-600 cursor-pointer hover:text-green-600 transition-colors"
              onClick={() => navigate("/allproducts")}
            >
              Kategori
            </span>
            <img
              src="https://i.pravatar.cc/40?img=12"
              alt="avatar"
              className="w-8 h-8 rounded-full object-cover cursor-pointer"
            />
          </div>
        </div>
      </header>
      {/* PAGE HEADER */}
      <div className="max-w-6xl mx-auto px-6 pt-10">
        <h1 className="text-gray-900 font-extrabold text-3xl mb-1">
          Koleksi Video Pembelajaran Unggulan
        </h1>
        <p className="text-gray-400 text-sm mb-8">
          Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 flex gap-8 pb-16">
        {/* SIDEBAR FILTER */}
        <aside className="w-64 shrink-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-700 font-semibold">Filter</h2>
            <button className="text-orange-500 text-sm font-medium hover:underline">
              Reset
            </button>
          </div>

          <FilterGroup
            title="Bidang Studi"
            icon={
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M3 9h18M9 4v16" strokeLinecap="round" />
              </svg>
            }
          >
            {filterBidangStudi.map((item) => (
              <label
                key={item}
                className="flex items-center gap-2.5 mb-3 text-sm text-gray-600 cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-300 text-green-500 focus:ring-green-400"
                />
                {item}
              </label>
            ))}
          </FilterGroup>

          <FilterGroup
            title="Harga"
            icon={
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M20 7H4a1 1 0 00-1 1v3c1.5 0 2 1 2 2s-.5 2-2 2v3a1 1 0 001 1h16a1 1 0 001-1v-3c-1.5 0-2-1-2-2s.5-2 2-2V8a1 1 0 00-1-1z"
                  strokeLinejoin="round"
                />
              </svg>
            }
          >
            {filterHarga.map((item) => (
              <label
                key={item}
                className="flex items-center gap-2.5 mb-3 text-sm text-gray-600 cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-300 text-green-500 focus:ring-green-400"
                />
                {item}
              </label>
            ))}
          </FilterGroup>

          <FilterGroup
            title="Durasi"
            icon={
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
            }
          >
            {filterDurasi.map((item) => (
              <label
                key={item}
                className="flex items-center gap-2.5 mb-3 text-sm text-gray-600 cursor-pointer"
              >
                <input
                  type="radio"
                  name="durasi"
                  className="w-4 h-4 border-gray-300 text-green-500 focus:ring-green-400"
                />
                {item}
              </label>
            ))}
          </FilterGroup>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1">
          {/* TOOLBAR */}
          <div className="flex items-center justify-end gap-3 mb-6">
            <div className="relative">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-600 bg-white hover:border-gray-300"
              >
                {sortValue}
                <svg
                  className={`w-3.5 h-3.5 transition-transform ${sortOpen ? "rotate-180" : ""}`}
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
              {sortOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-100 rounded-lg shadow-lg z-10 py-2">
                  {sortOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => {
                        setSortValue(opt);
                        setSortOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                        sortValue === opt
                          ? "bg-green-50 text-gray-800"
                          : "text-gray-600"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari Kelas"
                className="border border-gray-200 rounded-lg pl-4 pr-10 py-2 text-sm text-gray-600 outline-none focus:border-green-400 w-56"
              />
              <svg
                className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* COURSE GRID */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            onClick={() => navigate("/coursedetail")}
          >
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {/* PAGINATION */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-200 text-gray-500 hover:bg-gray-50"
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
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 flex items-center justify-center rounded-md text-sm font-medium transition-colors ${
                  currentPage === page
                    ? "bg-yellow-400 text-white"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-200 text-gray-500 hover:bg-gray-50"
            >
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
            {/* FOOTER */}
            <div>
              <footer className="bg-white border-t border-gray-200 pt-12 pb-6">
                <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row gap-10 mb-10">
                  {/* Brand - kiri */}
                  <div className="w-[55%] shrink-0">
                    <img
                      src={logoVideoBelajar}
                      alt="videobelajar"
                      className="h-10 mb-5"
                    />
                    <p className="text-base font-bold text-gray-800 leading-snug mb-3">
                      Gali Potensi Anda Melalui Pembelajaran
                      <br />
                      Video di hariesok.id!
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      Jl. Usman Effendi No. 50 Lowokwaru, Malang
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      +62-877-7123-1234
                    </p>
                  </div>

                  {/* 3 kolom kanan */}
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-8">
                    {/* Kategori */}
                    <div>
                      <h4 className="text-sm font-bold text-gray-800 mb-4">
                        Kategori
                      </h4>
                      {[
                        "Digital & Teknologi",
                        "Pemasaran",
                        "Manajemen Bisnis",
                        "Pengembangan Diri",
                        "Desain",
                      ].map((item) => (
                        <p
                          key={item}
                          className="text-sm text-gray-500 mb-3 hover:text-green-600 cursor-pointer transition-colors"
                        >
                          {item}
                        </p>
                      ))}
                    </div>

                    {/* Perusahaan */}
                    <div>
                      <h4 className="text-sm font-bold text-gray-800 mb-4">
                        Perusahaan
                      </h4>
                      {[
                        "Tentang Kami",
                        "FAQ",
                        "Kebijakan Privasi",
                        "Ketentuan Layanan",
                        "Bantuan",
                      ].map((item) => (
                        <p
                          key={item}
                          className="text-sm text-gray-500 mb-3 hover:text-green-600 cursor-pointer transition-colors"
                        >
                          {item}
                        </p>
                      ))}
                    </div>

                    {/* Komunitas */}
                    <div>
                      <h4 className="text-sm font-bold text-gray-800 mb-4">
                        Komunitas
                      </h4>
                      {["Tips Sukses", "Blog"].map((item) => (
                        <p
                          key={item}
                          className="text-sm text-gray-500 mb-3 hover:text-green-600 cursor-pointer transition-colors"
                        >
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom bar */}
                <div className="max-w-6xl mx-auto px-6 flex items-center justify-between border-t border-gray-100 pt-5">
                  <p className="text-sm text-gray-400">
                    @2023 Gerobak Sayur All Rights Reserved.
                  </p>
                  <div className="flex gap-2">
                    {/* LinkedIn */}
                    <div className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-600 cursor-pointer transition-colors">
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </div>
                    {/* Facebook */}
                    <div className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-600 cursor-pointer transition-colors">
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                      </svg>
                    </div>
                    {/* Instagram */}
                    <div className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-600 cursor-pointer transition-colors">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <rect
                          x="2"
                          y="2"
                          width="20"
                          height="20"
                          rx="5"
                          ry="5"
                        />
                        <circle cx="12" cy="12" r="4" />
                        <circle
                          cx="17.5"
                          cy="6.5"
                          r="0.5"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                    {/* Twitter/X */}
                    <div className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-600 cursor-pointer transition-colors">
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </footer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
