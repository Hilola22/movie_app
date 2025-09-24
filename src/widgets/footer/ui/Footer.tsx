import { memo } from "react";

export const Footer = memo(() => {
  return (
    <footer className="bg-black w-full text-gray-400 mt-20 py-8">
      <div className="container mx-auto max-w-6xl px-6 rounded-lg">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          <div>
            <div className="mb-4">
              <img
                src="/path/to/google-play-badge.png"
                alt="Google Play"
                className="h-10 inline-block mr-2"
              />
              <img
                src="/path/to/app-store-badge.png"
                alt="App Store"
                className="h-10 inline-block"
              />
            </div>
            <p>© 2025 BILD TICK. All rights reserved.</p>
          </div>
          <div className="flex gap-16">
            <div>
              <h4 className="text-white font-semibold mb-2">О нас</h4>
              <ul>
                <li>Публичная оферта</li>
                <li>Реклама</li>
                <li>F.A.Q</li>
                <li>Контакты</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Категории</h4>
              <ul>
                <li>Кино</li>
                <li>Театр</li>
                <li>Концерты</li>
                <li>Спорт</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">
                Свяжитесь с нами
              </h4>
              <p className="text-red-600 font-semibold">+998 (95) 897-33-38</p>
              <div className="flex gap-3 mt-2 text-white">
                <a href="#" aria-label="Instagram">
                  IG
                </a>
                <a href="#" aria-label="Telegram">
                  TG
                </a>
                <a href="#" aria-label="YouTube">
                  YT
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});
  