import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const sidebarMenu = [
  {
    id: "profil",
    label: "Profil Saya",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
      </svg>
    ),
  },
  {
    id: "kelas",
    label: "Kelas Saya",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <rect x="2" y="6" width="15" height="12" rx="2" />
        <path d="M17 10l5-3v10l-5-3" />
      </svg>
    ),
  },
  {
    id: "pesanan",
    label: "Pesanan Saya",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="M3 6h18M3 6l2 13h14l2-13M8 10v4M16 10v4" />
      </svg>
    ),
  },
];

export default function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profil");
  const [formData, setFormData] = useState({
    name: "Jennie Ruby Jane",
    email: "rubyjane@gmail.com",
    countryCode: "+62",
    phone: "81234567890",
  });

  const handleChange = (field) => (e) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Profil berhasil disimpan!");
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* SIDEBAR */}
          <aside className="w-full md:w-56 shrink-0">
            <h2 className="font-bold text-gray-900 mb-1">Ubah Profil</h2>
            <p className="text-xs text-gray-400 mb-5">Ubah data diri Anda</p>

            <nav className="flex flex-col gap-2">
              {sidebarMenu.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm font-medium text-left transition-colors ${
                    activeTab === item.id
                      ? "bg-yellow-50 text-yellow-600 border border-yellow-200"
                      : "text-gray-400 hover:bg-gray-50"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* MAIN CONTENT */}
          <main className="flex-1">
            {activeTab === "profil" && (
              <div className="border border-gray-100 rounded-xl p-6">
                {/* PROFILE HEADER */}
                <div className="flex items-center gap-4 mb-8">
                  <img
                    src="https://i.pravatar.cc/64?img=47"
                    alt="Jennie Ruby Jane"
                    className="w-14 h-14 rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-bold text-gray-900">Jennie Ruby Jane</p>
                    <p className="text-sm text-gray-500 mb-1">
                      rubyjane@gmail.com
                    </p>
                    <button
                      type="button"
                      className="text-orange-500 text-xs font-semibold hover:underline"
                    >
                      Ganti Foto Profil
                    </button>
                  </div>
                </div>

                {/* FORM */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={handleChange("name")}
                        className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-green-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">
                        E-Mail
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={handleChange("email")}
                        className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-green-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">
                        No. Hp
                      </label>
                      <div className="flex gap-2">
                        <select
                          value={formData.countryCode}
                          onChange={handleChange("countryCode")}
                          className="border border-gray-200 rounded-lg px-2.5 py-2.5 text-sm text-gray-700 outline-none focus:border-green-400"
                        >
                          <option value="+62">+62</option>
                          <option value="+1">+1</option>
                          <option value="+44">+44</option>
                        </select>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange("phone")}
                          className="flex-1 border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-green-400"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-green-500 hover:bg-green-400 text-white font-semibold text-sm px-8 py-2.5 rounded-lg transition-colors"
                    >
                      Simpan
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === "kelas" && (
              <div className="border border-gray-100 rounded-xl p-6 text-sm text-gray-500">
                Belum ada kelas yang diikuti.
              </div>
            )}

            {activeTab === "pesanan" && (
              <div className="border border-gray-100 rounded-xl p-6 text-sm text-gray-500">
                Belum ada riwayat pesanan.
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
