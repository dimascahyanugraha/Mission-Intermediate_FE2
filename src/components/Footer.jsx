import logoVideoBelajar from "../assets/logo_video_belajar.png";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-10 mb-10">
        {/* Brand - kiri */}
        <div className="md:w-[55%] shrink-0">
          <img src={logoVideoBelajar} alt="videobelajar" className="h-8 mb-5" />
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
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-8">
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
            <h4 className="text-sm font-bold text-gray-800 mb-4">Perusahaan</h4>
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
            <h4 className="text-sm font-bold text-gray-800 mb-4">Komunitas</h4>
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
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-100 pt-5">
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
  );
}
