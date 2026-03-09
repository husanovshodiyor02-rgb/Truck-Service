import React from "react";
import Img3 from '../assets/img/img3.png'
import Img5 from "../assets/img/img5.png";

const ServiceCard = ({ title, description, image, imgClass }) => (
  <div className="bg-[#f4f6f9] rounded-[20px] p-6 sm:p-8 flex flex-col sm:flex-row justify-between relative overflow-hidden group min-h-[220px]">
    <div className="w-full sm:w-[60%] z-10 relative">
      <h3 className="text-[22px] font-bold text-[#1a1a1a] mb-3 leading-tight">
        {title}
      </h3>
      <p className="text-[#6b7280] text-sm leading-relaxed pr-4">
        {description}
      </p>
    </div>

    <div className="w-full sm:w-[40%] mt-6 sm:mt-0 relative">
      <img
        src={image}
        alt={title}
        className={`absolute -bottom-2.5 -right-2.5 sm:-bottom-5 sm:-right-5 object-contain transition-transform duration-300 group-hover:scale-105 ${imgClass}`}
      />
    </div>
  </div>
);

export default function Services() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-3xl sm:text-[34px] font-bold text-[#1a1a1a] mb-4">
          Любые услуги за ваши денишки
        </h2>
        <p className="text-gray-500 text-base sm:text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc odio in
          et, lectus sit lorem id integer.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        <ServiceCard
          title="Б/у запчасти для грузовых авто из Европы"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc odio in et, lectus sit lorem id integer."
          image={Img3}
          imgClass="w-[180px] sm:w-[220px]"
        />

        <ServiceCard
          title="Автомойка грузовых и легковых авто"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc odio in et, lectus sit lorem id integer."
          image={Img3}
          imgClass="w-[200px] sm:w-[260px] right-[10px]"
        />

        <ServiceCard
          title="Магазин аксессуаров"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc odio in et, lectus sit lorem id integer."
          image={Img5}
          imgClass="w-[160px] sm:w-[200px]"
        />

        <ServiceCard
          title="Пункт замены масла легковых авто"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc odio in et, lectus sit lorem id integer."
          image={Img5}
          imgClass="w-[140px] sm:w-[160px]"
        />
      </div>
    </section>
  );
}
