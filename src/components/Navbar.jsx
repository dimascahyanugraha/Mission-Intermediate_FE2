import { Link } from "react-router-dom";
import logoVideoBelajar from "../assets/logo_video_belajar.png";

export default function Navbar() {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/">
          <img src={logoVideoBelajar} alt="videobelajar" className="h-7" />
        </Link>
        <div className="flex items-center gap-6">
          <span className="text-sm text-gray-600 cursor-pointer hover:text-green-600 transition-colors">
            Kategori
          </span>
          <img
            src="https://i.pravatar.cc/40?img=12"
            alt="avatar"
            className="w-9 h-9 rounded-full object-cover cursor-pointer"
          />
        </div>
      </div>
    </header>
  );
}
