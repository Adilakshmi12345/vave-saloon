import React from "react";
import { Link } from "react-router-dom";
const services = [
  { name: "Haircut", img: "images/haircut.png" },
  { name: "Straightening", img: "images/straightening.svg" },
  { name: "Pedicure", img: "images/pedicure.svg" },
  { name: "Facials", img: "images/facials.svg" },
  { name: "Nails", img: "images/nails.svg" },
  { name: "Massage", img: "images/massage.svg" },
  { name: "Makeup", img: "images/makeup.svg" },
];

const SalonServices = () => {
  return (
    <section
      className="
        flex flex-col items-center w-full bg-black
        px-4 py-12
        sm:px-6 sm:py-16
        md:px-8 md:py-20
        lg:px-16 lg:py-24
        xl:px-24 xl:py-28
      "
    >
      {/* Heading */}
      <div className="mb-8 lg:mb-12">
        <h2
          className="text-center text-2xl md:text-4xl lg:text-5xl font-semibold text-[#E8D7D6] tracking-wide mb-4"
          style={{ fontFamily: "Cinzel", fontWeight: 600 }}
        >
          Our Signature Services, Crafted for Every Style
        </h2>
        <h1 className="text-white text-center text-base md:text-lg lg:text-xl font-['Poppins']">
          From precision haircuts to luxury skincare, explore our full range of
          salon services designed to
          <br className="hidden lg:block" /> elevate your look. Delivered by
          professionals, perfected for you.
        </h1>
      </div>

      {/* View All Button */}
      <div className="flex justify-center mb-8 lg:mb-12">
        <Link to="/services"
          aria-label="View all services"
          className="bg-[#6B867D] text-white px-8 py-2 rounded-full hover:bg-[#BB9897] focus:outline-none focus:ring-2 focus:ring-[#6B867D] focus:ring-offset-2 transition-colors duration-200 text-base font-medium font-['Cinzel']"
        >
          VIEW ALL
        </Link>
      </div>

      {/* Mobile & Tablet View (single uniform grid) */}
      <div className="w-full lg:hidden">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-3      md:gap-x-1 md:gap-y-12 place-items-center">
          {services.map((service, i) => (
            <div
              key={service.name}
              className="relative flex flex-col items-center w-full max-w-xs"
            >
              <div className="flex flex-col items-center rounded-2xl overflow-hidden shadow-md bg-white w-full sm:w-[180px] md:w-[200px] transition-transform duration-300 hover:scale-105">
                <img
                  src={service.img}
                  alt={service.name}
                  className="w-full h-[220px] sm:h-[240px] md:h-[280px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-5 w-[100px] lg:w-[150px] text-center text-base md:text-lg font-medium font-['Poppins'] text-gray-800 bg-[#F0E4E3] py-3 rounded-2xl">
                {service.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Laptop View (4 items top row, 3 centered bottom row) */}
      <div className="hidden lg:block w-full max-w-6xl">
        {/* First row - 4 items */}
        <div className="grid grid-cols-4 gap-x-12 gap-y-16 place-items-center mb-16">
          {services.slice(0, 4).map((service, i) => (
            <div
              key={service.name}
              className="relative flex flex-col items-center"
            >
              <div className="flex flex-col items-center rounded-2xl overflow-hidden shadow-md bg-white w-[220px] xl:w-[270px] transition-transform duration-300 hover:scale-105">
                <img
                  src={service.img}
                  alt={service.name}
                  className="w-full h-[320px] xl:h-[360px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-5 w-[200px] rounded-2xl text-center text-xl font-medium font-['Poppins'] text-gray-800 bg-[#F0E4E3] py-5  max-w-[270px]">
                {service.name}
              </div>
            </div>
          ))}
        </div>

        {/* Second row - 3 items (centered) */}
        <div
          className="grid grid-cols-3 gap-x-1 md:gap-x-0 gap-y-16 place-items-center mx-auto"
          style={{ maxWidth: "calc(270px * 3 + 48px * 2)" }}
        >
          {services.slice(4, 7).map((service, i) => (
            <div
              key={service.name}
              className="relative flex flex-col items-center"
            >
              <div className="flex flex-col items-center rounded-2xl overflow-hidden shadow-md bg-white w-[220px] xl:w-[270px] transition-transform duration-300 hover:scale-105">
                <img
                  src={service.img}
                  alt={service.name}
                  className="w-full h-[320px] xl:h-[360px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-5 w-[200px]  text-center text-xl font-medium font-['Poppins'] text-gray-800 bg-[#F0E4E3] py-5 rounded-2xl max-w-[270px]">
                {service.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SalonServices;
