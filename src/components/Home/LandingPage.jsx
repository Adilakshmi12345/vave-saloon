import React, { useState } from "react";
import SalonServices from "./SalonServices";
import GallerySection from "./GallerySection";
import Testimonials from "./Testimonials";
import Branches from "./Branches";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Modal } from "../Contact/Modal";
import { useEffect } from "react";
import ScrollButton from "../ScrollButton";

const collageVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", delay: 0.2 } },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.3 + i * 0.15, duration: 0.7, type: "spring" },
  }),
  float: {
    y: [0, -10, 0],
    transition: { repeat: Infinity, duration: 3, ease: "easeInOut" },
  },
};

const textVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { delay: 0.6, duration: 0.7, type: "spring" },
  },
};
const LandingPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [showModal, setShowModal] = useState(false);
  const MotionLink = motion(Link);
  return (
    <div className="relative overflow-hidden">
      <div className="relative w-full h-screen overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/about-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/48 z-10"></div>

        {/* Content Container */}
        <div
          className="relative z-20 flex flex-col items-center justify-center h-full w-full px-4  mx-auto lg:px-6
                  sm:max-w-xl sm:px-6 
                  md:max-w-2xl 
                  lg:max-w-3xl 
                  xl:max-w-4xl 
                  2xl:max-w-5xl"
        >
          {/* Main Heading */}
          <h1
            className="text-white text-3xl font-bold text-center leading-tight mb-4 font-['Cinzel']
                  sm:text-4xl sm:mb-5
                  md:text-5xl md:mb-6
                  lg:text-5xl
                  xl:text-6xl
                  2xl:text-7xl"
          >
            REDEFINING STYLE, ONE LOOK AT A TIME
          </h1>

          {/* Subtitle */}
          <p
            className="text-white text-base text-center mb-8 font-['Poppins']
                sm:text-lg sm:mb-9 sm:max-w-md
                md:text-xl md:mb-10 md:max-w-lg
                lg:max-w-xl
                xl:max-w-2xl
                2xl:text-xl 2xl:max-w-3xl"
          >
            Discover the ultimate salon experience across 25+ branches in
            Telangana. Hair. Beauty. Nails. Tattoos. All in one place
          </p>

          {/* Buttons Container */}
          <div
            className="flex flex-col gap-3 w-full px-4
                  sm:flex-row sm:gap-4 sm:px-0 sm:w-auto
                  md:gap-5
                  lg:gap-6"
          >
            <Link
              to="/services"
              className="bg-[#6B867D] hover:bg-[#CDA7A6] text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-300 font-['Cinzel']
                      sm:py-3 sm:px-8 text-center
                      md:text-lg"
            >
              EXPLORE SERVICES
            </Link>
            <button
              className="bg-transparent border-2 border-white text-white hover:bg-[#CDA7A6] hover:text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300
             sm:py-3 sm:px-8
             md:text-lg"
              onClick={() => setShowModal(true)}
            >
              BOOK NOW
            </button>

            {showModal && <Modal onClose={() => setShowModal(false)} />}
          </div>
        </div>
      </div>

      {/* Salon Services Section */}
      <SalonServices />

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }} // Changed here
        variants={{
          hidden: { opacity: 0, y: 60 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 2.5, // Increase this value for slower animation
              type: "spring",
              ease: [0.3, 0.7, 0.4, 1],
            },
          },
        }}
        className="
        bg-[#F8F4F3] w-full flex justify-center
        px-4 py-10
        sm:py-14 sm:px-8
        md:py-20 md:px-12
        lg:py-24 lg:px-20
        xl:py-32 xl:px-32
        2xl:py-40 2xl:px-44
        min-h-[600px] md:min-h-[700px] lg:min-h-[800px] xl:min-h-[880px]
      "
      >
        <div
          className="
          max-w-6xl w-full flex flex-col lg:flex-row items-center gap-12
          h-full
        "
        >
          {/* Image Collage */}
          <motion.div
            variants={collageVariants}
            className="relative w-full max-w-[400px] flex-shrink-0 flex justify-center mb-10 lg:mb-0"
          >
            {/* Main Image */}
            <motion.img
              src="images/main.png"
              alt="Salon Interior"
              custom={0}
              initial="hidden"
              animate={["visible", "float"]}
              variants={imageVariants}
              className="
              rounded-3xl object-cover shadow-lg
              w-[200px] h-[260px]
              sm:w-[320px] sm:h-[420px]
              md:w-[360px] md:h-[480px]
              lg:w-[400px] lg:h-[540px]
              transition-all duration-300
            "
            />
            {/* Top Overlapping Image */}
            <motion.img
              src="images/top.svg"
              alt="Service"
              custom={1}
              initial="hidden"
              animate="visible"
              variants={imageVariants}
              className="
              absolute
              -top-8 right-6
              sm:-top-4 sm:right-10
              w-[90px] h-[110px]
               sm:w-[120px] sm:h-[160px]
              md:w-[140px] md:h-[180px] md:-top-10 md:-right-6
              lg:w-[180px] lg:h-[240px] lg:-top-10 lg:-right-15
              rounded-3xl object-cover shadow-md border-4 border-[#F8F4F3]
              transition-all duration-300
            "
            />
            {/* Bottom Overlapping Image */}
            <motion.img
              src="images/bottom.svg"
              alt="Haircut"
              custom={2}
              initial="hidden"
              animate="visible"
              variants={imageVariants}
              className="
              absolute
              -bottom-4 left-4
              w-[90px] h-[110px]
              sm:-bottom-8 sm:-left-4 sm:w-[120px] sm:h-[160px]
              md:w-[140px] md:h-[180px] md:-bottom-10 md:-left-6
              lg:w-[180px] lg:h-[240px] lg:-bottom-10 lg:-left-15
              rounded-2xl object-cover shadow-md border-4 border-[#F8F4F3]
              transition-all duration-300
            "
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            variants={textVariants}
            className="flex-1 flex flex-col justify-center items-start px-2 sm:px-6 md:px-10 lg:px-19"
          >
            <h2
              className="
              text-2xl sm:text-3xl md:text-4xl lg:text-5xl
              font-semibold text-[#CDA7A6] mb-4
              font-['Cinzel'] tracking-wide
            "
              style={{ fontVariant: "small-caps" }}
            >
              The Vave Experience
            </h2>
            <p
              className="
              text-base sm:text-lg md:text-xl lg:text-2xl
              text-gray-800 mb-8 max-w-xl font-semibold font-['Poppins']
            "
            >
              At Vave Salon, we believe self-expression is a form of art. With
              25+ branches across Telangana, our team of expert stylists,
              beauticians, and artists deliver personalized experiences in hair,
              beauty, nails, and tattoos—all under one roof. Step into a space
              where luxury meets comfort, and leave feeling your absolute best.
            </p>
            <MotionLink
              to="/about"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.97 }}
              className="
    bg-[#6B867D] text-white px-8 py-2 rounded-full
    text-base sm:text-lg lg:text-xl font-medium shadow
    hover:bg-[#BB9897] transition-all duration-200
  "
            >
              Know More
            </MotionLink>
          </motion.div>
        </div>
      </motion.section>
      <GallerySection />
      
      <div className="flex flex-col-reverse lg:flex-row justify-center items-center py-10 md:py-16 xl:py-20 w-full bg-[#E8D7D6] px-4 sm:px-6 lg:px-12">
        {/* Content - will appear second on mobile, first on desktop */}
        <motion.div
          className="w-full max-w-3xl lg:w-[600px] xl:w-[630px] 2xl:w-[700px] text-center lg:text-left mt-10 lg:mt-0 lg:mb-0"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={textVariants}
        >
          <h2 className="font-['Cinzel'] text-3xl sm:text-4xl md:text-5xl xl:text-6xl 2xl:text-6xl text-[#6B867D] font-bold leading-tight mb-6">
            READY FOR YOUR GLOW- UP?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-black mb-8 px-2 sm:px-0">
            Join thousands who trust Vave Salon for flawless hair, skin, and
            style. Choose your branch and let's create something beautiful
            together.
          </p>
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowModal(true)}
            className="bg-[#6B867D] text-white font-semibold rounded-full px-6 sm:px-8 py-3 text-sm sm:text-base lg:text-lg shadow-sm hover:bg-[#5a7267] transition"
          >
            BOOK APPOINTMENT
          </motion.button>

          {showModal && <Modal onClose={() => setShowModal(false)} />}
        </motion.div>

        {/* Image - will appear first on mobile, second on desktop */}
        <motion.div
          className="w-full lg:w-auto flex justify-center px-2 sm:px-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={imageVariants}
        >
          <img
            src="images/cta.svg"
            alt="Salon Tools"
            className="w-[250px] sm:w-[300px] md:w-[380px] lg:w-[420px] xl:w-[480px] 2xl:w-[520px] h-auto object-contain"
          />
        </motion.div>
      </div>
      <Testimonials />
      <Branches />
      
    </div>
  );
};

export default LandingPage;
