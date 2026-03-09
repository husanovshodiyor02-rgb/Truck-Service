import React from "react";
import Em1 from "../assets/img/em1.png";
import Em2 from "../assets/img/em2.png";
import Em3 from "../assets/img/em3.png";
import Em4 from "../assets/img/em4.png";
import Em5 from "../assets/img/em5.png";

export default function AboutPartners() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      
        <div>
          <h2 className="text-3xl sm:text-[40px] font-bold text-[#1a1a1a] mb-6 leading-[1.1]">
            У вас вопрос кто мы а<br />
            кто мы блин
          </h2>
          <div className="space-y-4 text-gray-500 text-sm sm:text-base leading-relaxed">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc odio
              in et, lectus sit lorem id integer.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc odio
              in et, lectus sit lorem id integer.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc odio
              in et, lectus sit lorem id integer.
            </p>
          </div>
        </div>

       
        <div className="">
          <div className="flex items-center justify-center sm:gap-40 gap-20 mb-5">
            <img
              src={Em1}
              alt="Scania"
              className="h-10 sm:h-12 object-contain"
            />
            <img
              src={Em2}
              alt="Volvo"
              className="h-12 sm:h-16 object-contain"
            />
          </div>

          <img
            src={Em3}
            alt="MAN"
            className="h-10 sm:h-14 object-contain w-full sm:w-auto mt-4 sm:mt-0 mx-auto"
          />
          <div className="flex items-center justify-center sm:gap-40 gap-20 mt-5">
            <img src={Em4} alt="DAF" className="h-8 sm:h-10 object-contain" />
            <img
              src={Em5}
              alt="Renault"
              className="h-12 sm:h-16 object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
