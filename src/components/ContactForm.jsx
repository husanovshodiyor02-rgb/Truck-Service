import React from "react";

export default function ContactForm() {
  return (
    <section
      className="relative w-full bg-cover bg-center bg-no-repeat min-h-[500px] lg:min-h-[600px] flex items-center"
      style={{
       
        backgroundImage:
          "url('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
      }}
    >
   
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-center lg:justify-end py-12 lg:py-0">
      
        <div className="bg-white rounded-[24px] p-8 sm:p-10 lg:p-12 w-full max-w-lg shadow-2xl">
          <h2 className="text-4xl sm:text-[42px] font-bold text-[#1a1a1a] mb-4 leading-tight">
            Остались
            <br />
            вопросы?
          </h2>
          <p className="text-gray-500 text-base mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc odio
            in et, lectus sit lorem id integer.
          </p>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <input
                type="text"
                placeholder="Имя"
                className="w-full bg-[#f0f4ff] text-gray-800 placeholder-gray-400 px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
            </div>
            <div>
              <input
                type="tel"
                placeholder="Номер телефона"
                className="w-full bg-[#f0f4ff] text-gray-800 placeholder-gray-400 px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#4466FF] hover:bg-blue-700 text-white font-semibold text-lg py-4 rounded-xl transition-all shadow-lg shadow-blue-500/30 mt-2"
            >
              Отправить
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
