import React from "react";
import Img1 from '../assets/img/img1.png'
export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
      
        <div className="w-full lg:w-[45%] z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1a1a1a] mb-6 leading-[1.1]">
            Affordable truck service
          </h1>
          <p className="text-gray-500 text-base sm:text-lg mb-8 leading-relaxed max-w-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc odio
            in et, lectus sit lorem id integer.
          </p>
          <button className="bg-[#4466FF] hover:bg-blue-700 text-white font-semibold py-3.5 px-8 rounded-lg shadow-lg shadow-blue-500/30 transition-transform active:scale-95">
            Чета сделать
          </button>
        </div>

      
        <div className="w-full lg:w-[55%] relative mt-8 lg:mt-0">
      
          <img
            src={Img1}
            alt="Truck Fleet"
            className="w-full h-auto object-contain lg:scale-110 lg:origin-right"
           
          />
        </div>
      </div>
    </section>
  );
}
