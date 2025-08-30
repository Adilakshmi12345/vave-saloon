import HeroSection from "../About/HeroSection";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
const MotionLink = motion(Link);
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
  },
};
const images = [
  "images/gallery img1.svg",
  "images/gallery img2.svg",
  "images/gallery img3.svg",
  "images/gallery img4.svg",
  "images/gallery img5.svg",
  "images/gallery img6.svg",
];

const Gallery = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const aboutBg = "/images/about1.png";
  return (
    <>
      <HeroSection
        title="Gallery"
        description="Browse real moments from our salon and happy clients."
        bgImage={aboutBg}
      />
      <div className="flex items-center justify-center w-full bg-gray-950 py-8 md:py-12 lg:py-16">
        <div className="max-w-7xl px-4 w-full">
          {/* Heading Section */}
          <h1 className="text-center font-['Cinzel'] text-3xl xs:text-4xl sm:text-5xl font-black leading-tight mb-4 sm:mb-6 text-[#E8D7D6]">
            OUR WORK SPEAKS FOR ITSELF
          </h1>
          <p className="text-white text-center font-['Poppins'] text-base sm:text-lg md:text-xl lg:text-2xl font-normal leading-normal mb-8 sm:mb-12">
            A glimpse into the transformations, artistry, and confidence we
            craft every day at Vave Salon.
          </p>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-12 gap-4 gap-x-4 px-4 sm:px-8 md:px-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
          >
            {/* Column 1 */}
            <div className="col-span-12 md:col-span-3 flex flex-col gap-4">
              <motion.img
                src={images[0]}
                alt="Gallery 1"
                variants={imageVariants}
                className="rounded-xl object-cover w-full h-[300px] sm:h-[350px] md:h-[490px] 2xl:h-[540px]"
              />
              <motion.img
                src={images[1]}
                alt="Gallery 2"
                variants={imageVariants}
                className="rounded-xl object-cover w-full h-[240px] md:h-[260px]"
              />
            </div>

            {/* Column 2 */}
            <div className="col-span-12 md:col-span-6 flex flex-col gap-4">
              <motion.img
                src={images[2]}
                alt="Gallery 3"
                variants={imageVariants}
                className="rounded-xl object-cover w-full h-[240px] md:h-[260px]"
              />
              <motion.img
                src={images[3]}
                alt="Gallery 4"
                variants={imageVariants}
                className="rounded-xl object-cover w-full h-[490px] md:h-[540px]"
              />
            </div>

            {/* Column 3 */}
            <div className="col-span-12 md:col-span-3 flex flex-col gap-4">
              <motion.img
                src={images[4]}
                alt="Gallery 5"
                variants={imageVariants}
                className="rounded-xl object-cover w-full h-[240px] md:h-[260px]"
              />
              <motion.img
                src={images[5]}
                alt="Gallery 6"
                variants={imageVariants}
                className="rounded-xl object-cover w-full h-[490px] md:h-[540px]"
              />
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-12 gap-4 gap-x-4 px-4 sm:px-8 md:px-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
          >
            {/* Column 1 */}
            <div className="col-span-12 md:col-span-3 flex flex-col gap-4">
              <motion.img
                src={images[1]}
                alt="Gallery 2"
                variants={imageVariants}
                className="rounded-xl object-cover w-full h-[240px] md:h-[260px]"
              />
              <motion.img
                src={images[0]}
                alt="Gallery 1"
                variants={imageVariants}
                className="rounded-xl object-cover w-full h-[300px] sm:h-[350px] lg:h-[540px] md:h-[540px] 2xl:h-[540px]"
              />
            </div>
            {/* Column 2 */}
            <div className="col-span-12 md:col-span-3 flex flex-col gap-4">
            
              <motion.img
                src={images[5]}
                alt="Gallery 6"
                variants={imageVariants}
                className="rounded-xl object-cover w-full h-[490px] md:h-[540px]"
              />
                <motion.img
                src={images[4]}
                alt="Gallery 5"
                variants={imageVariants}
                className="rounded-xl object-cover w-full h-[240px] md:h-[260px]"
              />  
            </div>

            {/* Column 2 */}
            <div className="col-span-12 md:col-span-6 flex flex-col gap-4">
              <motion.img
                src={images[2]}
                alt="Gallery 3"
                variants={imageVariants}
                className="rounded-xl object-cover w-full h-[240px] md:h-[260px]"
              />
              <motion.img
                src={images[3]}
                alt="Gallery 4"
                variants={imageVariants}
                className="rounded-xl object-cover w-full h-[490px] md:h-[540px]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};
export default Gallery;
