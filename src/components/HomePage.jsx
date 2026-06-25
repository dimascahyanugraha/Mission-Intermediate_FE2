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
    price: "Rp 300K",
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
  {
    id: 7,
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
    id: 8,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=220&fit=crop",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...",
    instructor: "Jenna Ortega",
    role: "Senior Accountant di",
    company: "Gojek",
    avatar: "https://i.pravatar.cc/32?img=8",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
  },
  {
    id: 9,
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
            <span className="text-[10px] text-gray-400">
              {course.rating} ({course.reviews})
            </span>
          </div>
          <span className="text-green-600 font-bold text-sm">
            {course.price}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("Semua Kelas");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f6f2e9] font-sans">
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

      {/* HERO SECTION */}
      <div className="w-full px-6 py-6">
        <section
          className="relative max-w-6xl mx-auto rounded-2xl overflow-hidden flex flex-col items-center justify-center text-center px-8 py-16"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.60), rgba(0,0,0,0.60)), url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1400&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "280px",
          }}
        >
          <h1 className="text-white font-extrabold text-2xl md:text-3xl leading-tight max-w-xl mb-3">
            Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video
            Interaktif!
          </h1>
          <p className="text-gray-300 text-xs max-w-lg mb-7 leading-relaxed">
            Temukan ilmu baru yang menarik dan mendalam melalui koleksi video
            pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat
            berpartisipasi dalam latihan interaktif yang akan meningkatkan
            pemahaman Anda.
          </p>
          <button className="bg-green-500 hover:bg-green-400 text-white font-semibold text-sm px-6 py-1 rounded-md transition-colors duration-200 ">
            Temukan Video Course untuk Dipelajari!
          </button>
        </section>
      </div>

      {/* COURSE COLLECTION SECTION */}
      <section className="px-6 md:px-10 py-10 max-w-6xl mx-auto">
        <h2 className="text-gray-900 font-bold text-lg mb-0.5">
          Koleksi Video Pembelajaran Unggulan
        </h2>
        <p className="text-gray-400 text-xs mb-5">
          Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!
        </p>

        {/* Category Tabs */}
        <div className="flex gap-6 border-b border-gray-200 mb-7 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`pb-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                activeCategory === cat
                  ? "text-gray-900 border-b-2 border-orange-500"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          onClick={() => navigate("/coursedetail")}
        >
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <div className="bg-[#f6f2e9] px-6 py-8">
        <section
          className="relative max-w-6xl mx-auto rounded-2xl overflow-hidden text-center py-16"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1400&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <p className="text-gray-300 text-xs uppercase tracking-widest mb-3">
            Newsletter
          </p>
          <h2 className="text-white font-bold text-3xl mb-3">
            Mau Belajar Lebih Banyak?
          </h2>
          <p className="text-gray-300 text-sm max-w-md mx-auto mb-8 leading-relaxed">
            Daftarkan dirimu untuk mendapatkan informasi terbaru dan penawaran
            spesial dari program-program terbaik hariesok.id
          </p>
          <div className="flex items-center max-w-lg mx-auto bg-white rounded-xl overflow-hidden shadow-md p-1.5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan Emailmu"
              className="flex-1 px-5 py-3 text-sm text-gray-500 outline-none bg-transparent"
            />
            <button className="bg-yellow-400 hover:bg-yellow-300 text-white font-semibold text-sm px-8 py-3 rounded-lg transition-colors duration-200 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-200 pt-12 pb-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row gap-8 mb-10">
          {/* Brand - kiri */}
          <div className="w-[65%] shrink-0">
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
            <p className="text-sm text-gray-500 mt-1">+62-877-7123-1234</p>
          </div>

          {/* 3 kolom kanan */}
          <div className="flex-1 grid grid-cols-3 gap-4">
            {/* Kategori */}
            <div>
              <h4 className="text-sm font-bold text-gray-800 mb-4">Kategori</h4>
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
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </div>
            {/* Facebook */}
            <div className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-600 cursor-pointer transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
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
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
            </div>
            {/* Twitter/X */}
            <div className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-600 cursor-pointer transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
