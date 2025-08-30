import React from "react";
import { motion } from "framer-motion";

const brandLogos = [
  { src: "images/image 33.svg", alt: "Olaplex" },
  { src: "images/image 34.svg", alt: "Kerastase" },
  { src: "images/image 35.svg", alt: "Redken" },
  { src: "images/image 36.svg", alt: "Moroccanoil" },
  { src: "images/image 37.svg", alt: "L'Oreal" },
  { src: "images/image 38.svg", alt: "K18 Biomimetic Hairscience" },
  { src: "images/image 43.svg", alt: "Matrix" },
  { src: "images/image 38.svg", alt: "K18 Biomimetic Hairscience" }, // Appears twice in the image
  { src: "images/image 39.svg", alt: "Wella" },
  { src: "images/image 41.svg", alt: "Schwarzkopf" },
  { src: "images/image 42.svg", alt: "Pureology" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const BrandPartners = () => (
  <section className="flex flex-col items-center self-stretch px-6 py-16 gap-5 sm:px-12 sm:py-24 sm:gap-5 md:px-24  md:gap-3 lg:px-32 lg:py-[120px] lg:gap-[5px] xl:px-40 xl:py-[120px] 2xl:px-60 2xl:py-[120px] bg-white w-full">
    <h2 className="text-center lg:text-[48px] text-3xl sm:text-4xl font-bold text-[#b99393] uppercase tracking-wide font-['Cinzel']">
      We Use Only the Best
    </h2>
    <p className="lg:text-[28px] text-center text-lg sm:text-xl text-gray-800 max-w-8xl font-['Poppins']">
      Your hair and skin deserve premium care. At Vave Salon, we partner with
      top-tier professional brands known for their quality, safety, and
      performance — ensuring every treatment delivers beautiful, lasting
      results.
    </p>
    <p className="lg:text-[28px] text-center text-base sm:text-lg text-gray-700 max-w-8xl font-['Poppins'] ">
      Our product partners include trusted names in hair care, skin wellness,
      and salon-grade beauty
    </p>
   <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center items-center gap-4 sm:gap-x-12 sm:gap-y-8 w-full max-w-8xl mt-8">
  {brandLogos.map((logo, idx) => (
    <motion.div
      key={idx}
      className="flex items-center justify-center w-28 h-14 xs:w-32 xs:h-16 sm:w-36 sm:h-20 md:w-40 md:h-24 p-2 grayscale-0 transition"
      custom={idx}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.3 }}
      variants={fadeInUp}
      whileHover={{
        scale: 1.08,
        filter: "grayscale(0%) drop-shadow(0 2px 8px #b99393aa)",
        transition: { duration: 0.2 },
      }}
    >
      <img
        src={logo.src}
        alt={logo.alt}
        className="max-h-full max-w-full object-contain"
        loading="lazy"
      />
    </motion.div>
  ))}
</div>
  </section>
);

export default BrandPartners;
