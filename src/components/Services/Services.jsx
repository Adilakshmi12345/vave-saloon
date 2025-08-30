import HeroSection from "../About/HeroSection";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const aboutBg = "images/services1.png";
const services = [
  { label: "Hair cuts", img: "images/imgservice1.svg" },
  { label: "Hair Styling", img: "images/img (1).svg" },
  { label: "Shampoo & Conditioner", img: "images/img (2).svg" },
  { label: "Colors", img: "images/img (3).svg" },
  { label: "Straightening", img: "images/img (4).svg" },
  { label: "Hair Spa Treatments", img: "images/img (5).svg" },
  { label: "Henna", img: "images/img (6).svg" },
  { label: "Threading", img: "images/img (7).svg" },
  { label: "Piercing", img: "images/img (8).svg" },
  { label: "Bleaching", img: "images/img (9).svg" },
  { label: "DE-TAN", img: "images/img (10).svg" },
  { label: "Waxing", img: "images/img (11).svg" },
  { label: "Head & Feet Massage", img: "images/img (12).svg" },
  { label: "Clean Up's", img: "images/img (13).svg" },
  { label: "Facials", img: "images/img (14).svg" },
  { label: "Fruit Pack", img: "images/img (15).svg" },
  { label: "Hydra Facial", img: "images/img (16).svg" },
  { label: "Body Polishing", img: "images/img (17).svg" },
  { label: "Manicure", img: "images/img (17).svg" },
  { label: "Pedicure", img: "images/img (18).svg" },
  { label: "Nails", img: "images/img (19).svg" },
  { label: "Massage", img: "images/img (20).svg" },
  { label: "Body Treats", img: "images/img (21).svg" },
  { label: "Makeup", img: "images/img (22).svg" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 40 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80 },
  },
};

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HeroSection
        title="Our Services"
        description="From styling to skin care, explore our full range of salon and at-home experiences."
        bgImage={aboutBg}
      />
      <div className="flex flex-col items-center gap-5 p-5  w-full bg-gray-950">
        <h2 className="text-center text-2xl sm:text-3xl lg:text-[48px] font-['Cinzel'] md:text-4xl font-semibold mb-1 text-[#E8D7D6]">
          Your Self-Care Starts Here
        </h2>
        <h1 className="text-white font-['Poppins'] lg:text-[24px]">
          Explore our curated range of hair, skin, and beauty services crafted
          for indulgence and results.
        </h1>

        {/* Mobile View (2 cards per row) */}
        <div className="w-full lg:hidden">
          <motion.div
            className="grid grid-cols-2 gap-y-8 gap-x-4 md:gap-6 place-items-center"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {services.map((service) => (
              <motion.div
                key={service.label}
                className="relative flex flex-col items-center w-full max-w-xs"
                variants={cardVariants}
              >
                <div className="flex flex-col items-center rounded-2xl overflow-hidden shadow-md bg-white w-full transition-transform duration-300 hover:scale-105">
                  <img
                    src={service.img}
                    alt={service.label}
                    className="w-full h-[220px] sm:h-[240px] object-cover"
                    loading="lazy"
                  />
                </div>
                <Link
                  to="/subservice"
                  className="absolute -bottom-4 w-[90%] text-center text-base font-medium font-['Poppins'] text-gray-800 bg-[#F0E4E3] py-3 rounded-md"
                >
                  {service.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Tablet View (3 cards per row) */}
        <div className="hidden md:block lg:hidden w-full">
          <motion.div
            className="grid grid-cols-3 gap-y-10 place-items-center"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {services.map((service) => (
              <motion.div
                key={service.label}
                className="relative flex flex-col items-center w-full max-w-xs"
                variants={cardVariants}
              >
                <div className="flex flex-col items-center rounded-2xl overflow-hidden shadow-md bg-white w-full transition-transform duration-300 hover:scale-105">
                  <img
                    src={service.img}
                    alt={service.label}
                    className="w-full h-[280px] object-cover"
                    loading="lazy"
                  />
                </div>
                <Link
                  to="/subservice"
                  className="absolute -bottom-4 w-[50%] text-center text-base font-medium font-['Poppins'] text-gray-800 bg-[#F0E4E3] py-3 rounded-md"
                >
                  {service.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Laptop View (4 cards per row) */}
        <div className="hidden lg:block w-full max-w-6xl">
          <motion.div
            className="grid grid-cols-4 gap-8 place-items-center"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {services.map((service) => (
              <motion.div
                key={service.label}
                className="relative flex flex-col items-center"
                variants={cardVariants}
              >
                <div className="flex flex-col items-center  rounded-2xl overflow-hidden shadow-md bg-white w-[250px] transition-transform duration-300 hover:scale-105">
                  <img
                    src={service.img}
                    alt={service.label}
                    className="w-full h-[360px] object-cover"
                    loading="lazy"
                  />
                </div>
                <Link
                  to="/subservice"
                  className="absolute -bottom-4 w-[80%] text-center text-lg font-medium font-['Poppins'] text-gray-800 bg-[#F0E4E3] py-3 rounded-md"
                >
                  {service.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Services;
