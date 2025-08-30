import React from "react";
import HeroSection from "./HeroSection";
import Testimonials from "../Home/Testimonials";
import BrandPartners from "./BrandParners";
import MeetTheExperts from "./MeetTheExperts";
import { useEffect } from "react";
import { Modal } from "../Contact/Modal";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ScissorsIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="49"
    height="48"
    viewBox="0 0 49 48"
    fill="none"
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M12.5 6C8.08172 6 4.5 9.58172 4.5 14C4.5 18.4183 8.08172 22 12.5 22C14.5501 22 16.4201 21.2288 17.8357 19.9608L23.8946 24L17.8357 28.0392C16.4201 26.7712 14.5501 26 12.5 26C8.08172 26 4.5 29.5818 4.5 34C4.5 38.4182 8.08172 42 12.5 42C16.9183 42 20.5 38.4182 20.5 34C20.5 33.0772 20.3438 32.191 20.0563 31.3662L45.2736 14.5547L40.5586 12.8906L27.5 21.5964L20.0563 16.6338C20.3438 15.809 20.5 14.9228 20.5 14C20.5 9.58172 16.9183 6 12.5 6ZM8.5 14C8.5 11.7909 10.2909 10 12.5 10C14.7091 10 16.5 11.7909 16.5 14C16.5 16.2091 14.7091 18 12.5 18C10.2909 18 8.5 16.2091 8.5 14ZM8.5 34C8.5 31.7908 10.2909 30 12.5 30C14.7091 30 16.5 31.7908 16.5 34C16.5 36.2092 14.7091 38 12.5 38C10.2909 38 8.5 36.2092 8.5 34Z"
      fill="white"
    />
    <path
      d="M40.5001 35.0704L29.3029 27.6056L32.9085 25.2018L45.2737 33.4454L40.5001 35.0704Z"
      fill="white"
    />
  </svg>
);

const HomeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="49"
    height="48"
    viewBox="0 0 49 48"
    fill="none"
  >
    <path
      d="M24.5 2.42383L42.5 17.0488V42.0008L32.5 42V24H16.5V42H20.5V28H28.5V42H20.5H16.5L6.5 42.0008V17.0488L24.5 2.42383Z"
      fill="black"
    />
  </svg>
);

const BriefcaseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="49"
    height="48"
    viewBox="0 0 49 48"
    fill="none"
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M14.5048 6V14H4.5L4.50182 24H44.5004V28H26.5048V32H22.5048V28H4.50254L4.50508 42H44.5048L44.4994 14H34.5048V6H14.5048ZM30.5048 14V10H18.5048V14H30.5048Z"
      fill="white"
    />
  </svg>
);

const LaurelIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="49"
    height="48"
    viewBox="0 0 49 48"
    fill="none"
  >
    <path
      d="M19.444 35.8806C16.3772 38.4806 13.332 38.1564 10.2599 34.9084C17.4031 27.8172 26.2962 38.0922 18.4235 42M29.556 35.8806C32.6228 38.4806 35.668 38.1564 38.74 34.9084C31.597 27.8172 22.7038 38.0922 30.5764 42M14.3373 30.1608C13.1992 25.3422 10.2726 23.6648 5.5 25.0956C6.63818 29.9142 9.56478 31.5916 14.3373 30.1608ZM11.9811 23.4208C13.4222 18.6829 11.7326 15.7775 6.87882 14.6476C5.43764 19.3855 7.12732 22.291 11.9811 23.4208ZM14.2061 6C10.0344 8.70984 9.44756 12.0137 12.4341 15.9766C16.6059 13.2668 17.1927 9.9629 14.2061 6ZM34.6626 30.1608C35.8008 25.3422 38.7274 23.6648 43.5 25.0956C42.3618 29.9142 39.4352 31.5916 34.6626 30.1608ZM37.019 23.4208C35.5778 18.6829 37.2674 15.7775 42.1212 14.6476C43.5624 19.3855 41.8726 22.291 37.019 23.4208ZM34.7938 6C38.9656 8.70984 39.5524 12.0137 36.5658 15.9766C32.3942 13.2668 31.8074 9.9629 34.7938 6Z"
      stroke="black"
      stroke-width="2"
      stroke-linecap="square"
    />
  </svg>
);

const offers = [
  {
    icon: <ScissorsIcon />,
    title: "Premium Salon Services",
    description:
      "Transform your look with expert styling, cuts, color treatments, and personalized care — all delivered in a refined, relaxing environment.",
    bgColor: "bg-[#BB9897]", // Reddish
    textColor: "text-white",
  },
  {
    icon: <HomeIcon />,
    title: "At-Home Styling (Madhapur)",
    description:
      "Too busy to visit? Our Madhapur team brings the Vave experience to your home — convenience without compromise.",
    bgColor: "bg-[#D1D9D7]", // Reddish
    textColor: "text-gray-950",
  },
  {
    icon: <BriefcaseIcon />,
    title: "Trained Professionals",
    description:
      "Every stylist at Vave is handpicked for their skill, style, and sensitivity — ensuring a consistent, high-quality experience.",
    bgColor: "bg-[#BB9897]", // Reddish
    textColor: "text-white",
  },
  {
    icon: <LaurelIcon />,
    title: "Hygiene & Comfort Focused",
    description:
      "We follow industry-leading hygiene practices and create calm, beautifully maintained spaces where your comfort always comes first.",
    bgColor: "bg-[#D1D9D7]",
    textColor: "text-gray-950",
  },
];
// Animation variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

// const headingVariants = {
//   hidden: { opacity: 0, y: 30 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
// };
const imageVariants = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const textVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut", delay: 0.2 },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const buttonVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut", delay: 0.2 },
  },
  hover: {
    scale: 1.07,
    backgroundColor: "#CDA7A6",
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.97 },
};

// Replace with your actual image path or import
const aboutBg = "/images/about1.png";

const AboutUs = () => {
    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <HeroSection
        title="ABOUT US"
        description="More Than a Salon — It’s a Signature Experience"
        bgImage={aboutBg}
      />
      {/* what we offer section */}
      <div
        className="
        flex flex-col items-center gap-16 self-stretch
        px-4 sm:px-6 md:px-10 lg:px-32
        py-[60px] md:py-[80px] lg:py-[120px]
        bg-gray-950
      "
      >
        <div className="w-full flex flex-col items-center text-center">
          <motion.h2
            className="
            text-2xl xs:text-3xl sm:text-4xl md:text-[36px] lg:text-[48px]
            font-['Cinzel'] font-bold text-[#CBB6B6] mb-0 tracking-wide
          "
            style={{ letterSpacing: "2px" }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={headingVariants}
          >
            WHAT WE OFFER
          </motion.h2>
          <motion.h1
            className="
            text-white text-base xs:text-lg sm:text-xl md:text-2xl lg:text-[24px]
            mt-4 font-['Poppins']
          "
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={headingVariants}
          >
            At Vave Salon, we believe beauty is a personal experience. That’s
            why we offer thoughtfully curated
            <br className="hidden md:block" />
            services — from in-salon styling to doorstep grooming — all
            delivered by skilled professionals in a
            <br className="hidden md:block" />
            space that values comfort, elegance, and care.
          </motion.h1>
        </div>

        <motion.div
          className="
          grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4
          gap-8 w-full justify-center
        "
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          {offers.map((offer, idx) => (
            <motion.div
              key={idx}
              className={`
              flex flex-col items-center text-center rounded-xl 
              p-6 xs:p-8 w-full shadow-sm bg-[#BB9897] 
              ${offer.bgColor} ${offer.textColor}
            `}
              variants={cardVariants}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 8px 32px #b9939340",
                transition: { duration: 0.2 },
              }}
            >
              {offer.icon}
              <h3
                className="
                font-['Cinzel'] font-bold
                text-base xs:text-lg md:text-xl lg:text-[20px] mb-2
              "
              >
                {offer.title}
              </h3>
              <p
                className="
                text-xs xs:text-sm md:text-base font-['Poppins'] text-[14px]
              "
              >
                {offer.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
      {/*our journey section*/}

      <section className="overflow-hidden flex flex-col lg:flex-row p-8 sm:p-12 md:p-16 lg:p-20 xl:p-24 2xl:p-[120px] items-center gap-8 sm:gap-10 md:gap-12 lg:gap-16 self-stretch bg-[#FAF6F6]">
        {/* Image */}
        <motion.div
          className="flex-shrink-0 rounded-2xl sm:rounded-3xl overflow-hidden w-full lg:w-[500px] xl:w-[550px] 2xl:w-[630px] h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px]"
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <img
            src="/images/journey.svg"
            alt="Vave Salon Team"
            className="object-cover w-full h-full"
          />
        </motion.div>

        {/* Text Content */}
        <motion.div
          className="flex flex-col max-w-xl"
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2
            className="text-3xl sm:text-4xl md:text-[42px] lg:text-[48px] font-['Cinzel'] font-semibold mb-4 sm:mb-6 md:mb-8"
            style={{ color: "#CDA7A6" }}
          >
            Our Journey
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-950 font-['Poppins'] mb-4 sm:mb-5 md:mb-6">
            Founded with a passion for personal beauty and self-care, Vave Salon
            began with a simple idea: bring modern elegance and exceptional
            service to every client we meet.
          </p>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-950 font-['Poppins']">
            Today, we're proud to serve Hyderabad with two locations and an
            unwavering love for style, quality, and care.
          </p>
        </motion.div>
      </section>
      <Testimonials />
      <BrandPartners />
      {/* button repeat code */}
      <Button />
      <MeetTheExperts />
    </>
  );
};

export default AboutUs;

export const Button = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <div
      className="
        flex flex-col justify-between items-center self-stretch
        h-[390px] p-[60px]
        sm:p-[80px]
        md:p-[100px]
        lg:p-[120px]
        bg-cover bg-center
        relative
      "
      style={{
        backgroundImage: "url('images/about.png')",
      }}
    >
      <div className="absolute inset-0 bg-black/30 z-0 rounded-lg"></div>
      <div className="z-10 flex flex-col items-center w-full">
        <motion.h1
          className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold text-center drop-shadow-lg font-['Cinzel']"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
        >
          Ready for Your Glow-Up?
        </motion.h1>
        <motion.button
          className="mt-8 px-8 py-3 rounded-md bg-[#6B867D] text-white font-semibold text-lg shadow-lg transition hover:bg-[#CDA7A6] focus:outline-none font-['Poppins']"
          variants={buttonVariants}
          initial="hidden"
          whileInView="visible"
          whileHover="hover"
          whileTap="tap"
          viewport={{ once: false, amount: 0.5 }}
          onClick={() => setShowModal(true)}
        >
          Book Appointment
        </motion.button>
        <AnimatePresence>
          {showModal && <Modal onClose={() => setShowModal(false)} />}
        </AnimatePresence>
      </div>
    </div>
  );
};
