import { Button } from "../About/AboutUs";
import HeroSection from "../About/HeroSection";
const aboutBg = "/images/haircut.png";
import { motion } from "framer-motion";
import { useEffect } from "react";
const rowVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12, // Stagger animation by index
      duration: 0.6,
      type: "spring",
      stiffness: 80,
    },
  }),
};

const hairServices = [
  { id: 1, name: "Hair Cut with Brake", nonMemPrice: 400, memPrice: 380 },
  { id: 2, name: "Advanced Hair Cut", nonMemPrice: 800, memPrice: 720 },
  { id: 3, name: "Boy Hair Cut", nonMemPrice: 250, memPrice: 225 },
  { id: 4, name: "Kids Hair Cut", nonMemPrice: 200, memPrice: 180 },
  { id: 5, name: "Premium Hair Cut", nonMemPrice: 1000, memPrice: 900 },
];
const services = [
  {
    title: "Hair cuts",
    img: "images/imgservice1.svg",
    imgAlt: "Hair cuts",
    imgPosition: "object-center",
  },
  {
    title: "Hair Styling",
    img: "images/img (1).svg", // Example image, replace as needed
    imgAlt: "Hair Styling",
    imgPosition: "object-center",
  },
  {
    title: "Shampoo & Conditioner",
    img: "images/img (2).svg", // Example image, replace as needed
    imgAlt: "Shampoo & Conditioner",
    imgPosition: "object-center",
  },
  {
    title: "Colors",
    img: "images/img (3).svg", // Example image, replace as needed
    imgAlt: "Colors",
    imgPosition: "object-center",
  },
];
const SubServices = () => {
    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
  return (
    <>
      <div className="overflow-hidden">
        <HeroSection
          title="Haircut"
          description="More Than a Salon — It’s a Signature Experience"
          bgImage={aboutBg}
        />
        <div className=" flex flex-col items-center gap-16  md:p-[120px] w-full bg-gray-950  ">
          <h1 className="text-3xl md:text-4xl font-bold text-center text-[#E8D7D6] font-['Cinzel']">
            OUR HAIR CUTS STYLES
          </h1>

          <div className="w-full overflow-x-auto rounded-lg shadow-md">
            <table className="w-full max-w-4xl mx-auto bg-gray-950 rounded-lg overflow-hidden font-['Poppins']">
              <thead>
                <tr className=" text-white">
                  <th className="p-4 text-left">Service</th>
                  <th className="p-4 text-center">Non Mem. Price</th>
                  <th className="p-4 text-center">Mem. Price</th>
                </tr>
              </thead>
              <tbody>
                {hairServices.map((service, index) => (
                  <motion.tr
                    key={service.id}
                    className={`hover:bg-gray-950 ${
                      index % 2 === 0 ? "bg-gray-950" : "bg-gray-950"
                    }`}
                    variants={rowVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2 }}
                    custom={index}
                  >
                    <td className="p-4 font-medium text-white">
                      {service.name}
                    </td>
                    <td className="p-4 text-center text-white">
                      {service.nonMemPrice}
                    </td>
                    <td className="p-4 text-center text-white">
                      {service.memPrice}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="flex flex-col w-full  mx-auto items-center px-4 py-1 bg-gray-950">
          <h2
            className="text-center w-full text-2xl md:text-3xl font-semibold lg:text-[36px] text-[#e5d6d6] mb-3 tracking-wide font-['Cinzel']"
            style={{ letterSpacing: "0.05em" }}
          >
            YOU MAY ALSO LIKE
          </h2>
          <h1 className="w-full text-center lg:font-[24px] mb-10 text-white font-['Poppins']">
            Explore other services that pair perfectly with your haircut
            experience.
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 md:gap-x-12 gap-y-10 md:gap-y-16 place-items-center mb-16">
            {services.slice(0, 4).map((service, i) => (
              <div
                key={service.name}
                className="relative flex flex-col items-center"
              >
                <div className="flex flex-col items-center rounded-2xl overflow-hidden shadow-md bg-white w-[180px] sm:w-[200px] xl:w-[270px] transition-transform duration-300 hover:scale-105">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-[220px] sm:h-[260px] xl:h-[360px] object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-5 w-[140px] sm:w-[180px] lg:w-[200px] text-center text-base sm:text-lg xl:text-xl font-medium font-['Poppins'] text-gray-800 bg-[#F0E4E3] py-4 sm:py-6 rounded-2xl max-w-[270px]">
                  {service.title}
                </div>
              </div>
            ))}
          </div>
        </div>
        <Button />
      </div>
    </>
  );
};
export default SubServices;
