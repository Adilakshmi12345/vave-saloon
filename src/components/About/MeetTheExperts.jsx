import React from "react";
import Marquee from "react-fast-marquee";

const experts = [
  { name: "Ritu Mishra", img: "images/imge.svg", role: "Senior Stylist" },
  { name: "Ram", img: "images/img1e.svg", role: "Barber" },
  { name: "Varun", img: "images/img2e.svg", role: "Tattoo Artist" },
  { name: "Priya", img: "images/img3e.svg", role: "Colorist" },
  { name: "Kiran", img: "images/img3e.svg", role: "Makeup Artist" },
];

export default function MeetTheExperts() {
  return (
    <section className="w-full px-4 py-12 bg-gray-950">
      {/* Title */}
      <h2 className="text-center text-3xl md:text-4xl lg:text-[48px] font-bold tracking-wide text-[#E8D7D6] mb-5 uppercase font-['Cinzel']">
        Meet the Experts
      </h2>
      <h1 className="text-center text-white font-['Poppins'] mb-10 text-lg lg:text-[24px]">
        A team of artists, stylists, and beauty professionals dedicated to your glow.
      </h1>

      {/* Auto-scrolling Carousel */}
      <Marquee pauseOnHover={true} gradient={false} speed={100}>
        {experts.map((expert, idx) => (
          <div
            key={idx}
            className="bg-gray-900 rounded-xl shadow-md w-[260px] md:w-[280px] lg:w-[300px] mx-4 p-4 flex-shrink-0"
          >
            <img
              src={expert.img}
              alt={expert.name}
              className="w-full h-64 object-cover rounded-lg mb-4"
            />
            <div className="text-center">
              <h3 className="text-lg font-semibold text-white">{expert.name}</h3>
              <p className="text-sm text-white">{expert.role}</p>
            </div>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
