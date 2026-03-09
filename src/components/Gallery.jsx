import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";


import "swiper/css";
import "swiper/css/pagination";

export default function Gallery() {
  const images = [
    "https://as2.ftcdn.net/v2/jpg/05/01/31/25/1000_F_501312550_MprpvzVF1z1odcHxbf3Rcq9K3tK9LRA0.jpg",
    "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1519003722824-194d4455a60c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 gallery-section">
      <h2 className="text-3xl sm:text-[40px] font-bold text-[#1a1a1a] text-center mb-10">
        Фоточки
      </h2>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        className="w-full rounded-lg"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-[300px] sm:h-[400px] lg:h-[500px] relative">
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover rounded-sm"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
