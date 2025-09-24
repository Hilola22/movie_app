import { memo } from "react";
import logo from "@/shared/assets/logo.svg"

export const Header = memo(() => {
  return (
    <header className="bg-black px-6 py-7 flex items-center text-white">
      <div className="container mx-auto flex items-center justify-between gap-6">
        <div className="text-red-600 font-bold text-2xl cursor-pointer">
          <img src={logo} alt="" />
        </div>
        <nav className="hidden md:flex gap-6">
          <a href="#" className="hover:text-red-600">
            Афиша
          </a>
          <a href="#" className="hover:text-red-600">
            Онлайн
          </a>
          <a href="#" className="hover:text-red-600">
            Каталог
          </a>
          <a href="#" className="hover:text-red-600">
            Поиск
          </a>
        </nav>
        <div className="flex items-center gap-4">
          <select className="bg-black border border-gray-600 rounded px-2 text-white">
            <option>Ru</option>
            <option>En</option>
          </select>
          <button className="bg-red-600 px-4 py-1 rounded text-white hover:bg-red-700 transition">
            Войти
          </button>
        </div>
      </div>
    </header>
  );
});
