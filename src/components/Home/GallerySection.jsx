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

const GallerySection = () => {
  const images = [
    "images/gallery img1.svg",
    "images/gallery img2.svg",
    "images/gallery img3.svg",
    "images/gallery img4.svg",
    "images/gallery img5.svg",
    "images/gallery img6.svg",
  ];

  return (
    <div className="flex items-center justify-center w-full bg-gray-950 py-16">
      <div className="max-w-7xl px-4">
        <motion.h1
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={textVariants}
          className="text-center font-['Cinzel'] text-4xl md:text-5xl font-black leading-tight mb-6 text-[#E8D7D6]"
        >
          OUR WORK SPEAKS FOR ITSELF, THE VAVE LOOK
        </motion.h1>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={textVariants}
          className="text-white text-center font-['Poppins'] text-lg md:text-2xl font-normal leading-normal mb-12"
        >
          Browse our gallery of real client makeovers—from chic cuts and radiant
          skin to bold tattoos and nail artistry. <br /> Each look, a reflection
          of skill and individuality.
        </motion.p>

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
              className="rounded-xl object-cover w-full h-[300px] sm:h-[350px] md:h-[540px] 2xl:h-[540px]"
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

        <div className="flex justify-center mt-12">
          <MotionLink
            to="/gallery"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="bg-[#435049] text-white px-6 py-3 rounded-full font-['Poppins'] text-sm md:text-base hover:bg-[#BB9897] transition"
          >
            MORE FROM VAVE ★
          </MotionLink>
        </div>
      </div>
    </div>
  );
};

export default GallerySection;
