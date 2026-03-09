import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock, Phone, Menu, X } from "lucide-react";
import Logo from "../assets/img/logo.png";
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="w-full bg-white relative z-50">
 
      <div className="hidden lg:block border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between py-3 text-xs text-gray-500">
            <div className="flex space-x-12">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-700">Наш адрес:</p>
                  <p>г. Бишкек, ул. Ляляля 69</p>
                </div>
              </div>
              <div className="flex items-start gap-2 border-l pl-12 border-gray-200">
                <Clock className="w-4 h-4 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-700">График работы:</p>
                  <p>С 8:00 до 22:00 без выходных</p>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2 border-l pl-12 border-gray-200">
              <Phone className="w-4 h-4 text-gray-400 mt-0.5" />
              <div className="text-right">
                <p className="font-semibold text-gray-700">
                  +7 (708) 51 51 518
                </p>
                <p className="font-semibold text-gray-700">
                  +7 (700) 51 51 518
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

     
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-gray-100 lg:border-none">
        <div className="flex justify-between items-center py-4 lg:py-6">
        
          <Link to="/">
            <img src={Logo} className="w-45" alt="logo" />
          </Link>

        
          <div className="hidden lg:flex space-x-8 text-sm font-semibold text-gray-700">
            <Link to="/about" className="hover:text-blue-600 transition">
              Это мы
            </Link>
            <Link to="/why-us" className="hover:text-blue-600 transition">
              Почему мы?
            </Link>
            <Link to="/reasons" className="hover:text-blue-600 transition">
              А вот поэтому
            </Link>
            <Link to="/contacts" className="hover:text-blue-600 transition">
              Контакты
            </Link>
          </div>

    
          <div className="hidden lg:block">
            <button className="bg-[#4466FF] hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-6 rounded transition">
              Заказать звонок
            </button>
          </div>

       
          <button className="lg:hidden text-gray-900 p-2" onClick={toggleMenu}>
            {isMenuOpen ? (
              <X className="w-7 h-7" />
            ) : (
              <Menu className="w-7 h-7" />
            )}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-4 flex flex-col gap-4">
          <Link
            to="/about"
            onClick={toggleMenu}
            className="block text-base font-semibold text-gray-800 hover:text-blue-600"
          >
            Это мы
          </Link>
          <Link
            to="/why-us"
            onClick={toggleMenu}
            className="block text-base font-semibold text-gray-800 hover:text-blue-600"
          >
            Почему мы?
          </Link>
          <Link
            to="/reasons"
            onClick={toggleMenu}
            className="block text-base font-semibold text-gray-800 hover:text-blue-600"
          >
            А вот поэтому
          </Link>
          <Link
            to="/contacts"
            onClick={toggleMenu}
            className="block text-base font-semibold text-gray-800 hover:text-blue-600"
          >
            Контакты
          </Link>

          <div className="border-t border-gray-100 pt-4 mt-2">
            <p className="text-sm text-gray-500 mb-1">Позвоните нам:</p>
            <p className="font-bold text-gray-900">+7 (708) 51 51 518</p>
          </div>
          <button className="w-full bg-[#4466FF] text-white font-semibold py-3 rounded mt-2">
            Заказать звонок
          </button>
        </div>
      )}
    </header>
  );
}
