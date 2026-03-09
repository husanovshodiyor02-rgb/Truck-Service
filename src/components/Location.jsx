import React from "react";

export default function Location() {
  return (
    <section className="w-full flex flex-col lg:flex-row bg-[#f4f6f9]">

      <div className="w-full lg:w-1/2 px-4 sm:px-6 lg:px-20 py-16 lg:py-32 flex flex-col justify-center">
        <div className="max-w-md mx-auto lg:mx-0 lg:ml-auto w-full">
          <h2 className="text-3xl sm:text-[40px] font-bold text-[#1a1a1a] mb-6">
            Где мы?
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
      </div>

   
      <div className="w-full lg:w-1/2 min-h-[400px] lg:min-h-[auto] relative grayscale">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2923.328373302633!2d74.588496!3d42.886996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389ec81017e80fcd%3A0xc3fb532906d48231!2sBishkek%2C%20Kyrgyzstan!5e0!3m2!1sen!2s!4v1698765432100!5m2!1sen!2s"
          width="100%"
          height="100%"
          style={{ border: 0, position: "absolute", top: 0, left: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Bishkek Map"
        ></iframe>
      </div>
    </section>
  );
}
