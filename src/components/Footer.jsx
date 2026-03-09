import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Facebook, Instagram, PhoneCall } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#18181b] pt-16 pb-8 text-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-16">
        
          <div>
            <Link to="/" className="inline-flex items-center mb-6">
              <div className="flex items-end">
                <span className="text-[32px] font-black text-[#4466FF] tracking-tighter border-b-[3px] border-[#4466FF] leading-[0.8] pb-1">
                  EURO
                </span>
                <span className="text-white text-[9px] tracking-[0.2em] font-bold uppercase ml-1 leading-tight">
                  Truck
                  <br />
                  Service
                </span>
              </div>
            </Link>
          </div>

         
          <div>
            <h3 className="text-lg font-semibold mb-6">Главная</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-white transition text-sm"
                >
                  Это мы
                </Link>
              </li>
              <li>
                <Link
                  to="/who-we-are"
                  className="text-gray-400 hover:text-white transition text-sm"
                >
                  Кто мы
                </Link>
              </li>
              <li>
                <Link
                  to="/why-us"
                  className="text-gray-400 hover:text-white transition text-sm"
                >
                  Почему мы?
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-gray-400 hover:text-white transition text-sm"
                >
                  Остались вопросы
                </Link>
              </li>
              <li>
                <Link
                  to="/contacts"
                  className="text-gray-400 hover:text-white transition text-sm"
                >
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-lg font-semibold mb-6">Контакты</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>+7 (708) 802 88 88</li>
              <li>+7 (708) 803 88 88</li>
              <li>+7 (708) 51 51 518</li>
              <li>+7 (700) 51 51 518</li>
              <li className="flex items-center gap-2 pt-2 text-white">
                <PhoneCall className="w-4 h-4 text-gray-400" />
                <span>+7 (708) 802 88 88</span>
              </li>
              <li className="flex items-start gap-2 pt-1 text-white">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                <span>г. Бишкек, ул. Ляляля 69</span>
              </li>
            </ul>
          </div>

       
          <div>
            <h3 className="text-lg font-semibold mb-6">Следите за нами</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition text-sm"
                >
                  <Facebook className="w-5 h-5 text-white" />
                  truck_service_official
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition text-sm"
                >
                  <Instagram className="w-5 h-5 text-white" />
                  truck_service_official
                </a>
              </li>
            </ul>
          </div>
        </div>

       
        <div className="border-t border-[#333] pt-6 mt-8 flex justify-between items-center">
          <p className="text-[#888] text-[11px] sm:text-xs">
            Copyright © Truck Services {new Date().getFullYear()}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
