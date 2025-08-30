import React from "react";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.2, // Stagger cards
      type: "spring",
      stiffness: 80,
    },
  }),
};

const contentVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.2 } },
};

const mapVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.4 } },
};

const branches = [
  {
    name: "MADHAPUR, HYDERABAD",
    address: "Flat #xxx, Road name; Madhapur, Hyderabad.",
    phone: "91200000000X",
    mail: "madhapur@vavesalon.com",
    timings: "10:00 AM – 9:00 PM (All Days)",
    offers: "Offers Salon & Home Services",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.617030911774!2d78.38277871487742!3d17.4477539880444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91b9c5f5d3e1%3A0x3b6c7d3e8b3e7e1b!2sMadhapur%2C%20Hyderabad%2C%20Telangana%20500081!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin",
  },
  {
    name: "GACHIBOWLI BRANCH",
    address: "Flat #xxx, Road name; Gachibowli, Hyderabad.",
    phone: "91200000000X",
    mail: "gachibowli@vavesalon.com",
    timings: "10:00 AM – 9:00 PM (All Days)",
    offers: "Offers Salon Services Only",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.617030911774!2d78.38277871487742!3d17.4477539880444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91b9c5f5d3e1%3A0x3b6c7d3e8b3e7e1b!2sGachibowli%2C%20Hyderabad%2C%20Telangana%20500032!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin",
  },
];

export default function OurBranches() {
  return (
    <section className="w-full bg-gray-950 py-8 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-center text-3xl font-bold text-[#E8D7D6] mb-5 font-['Cinzel']">
          OUR BRANCHES
        </h1>

        <div className="flex flex-col gap-1 font-['Poppins'] ">
          {branches.map((branch, index) => (
            <motion.div
              key={index}
              className="text-white"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              custom={index}
            >
              {/* Branch Name */}
              <motion.h2
                className="text-xl font-bold mb-6 uppercase text-[#E8D7D6] text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.2 }}
              >
                {branch.name}
              </motion.h2>
            
              {/* Branch Info - Alternating layout */}
              <div
                className={`grid grid-cols-1 md:grid-cols-2 gap-5 ${
                  index % 2 === 1
                    ? "md:[&>*:nth-child(1)]:order-2 md:[&>*:nth-child(2)]:order-1"
                    : ""
                }`}
              >
                {/* Content Column */}
                <motion.div className="space-y-3 " variants={contentVariants}>
                  <p>
                    <span className="font-bold">Address:</span>
                    <br />
                    {branch.address}
                  </p>
                  <p>
                    <span className="font-bold">Phone:</span>
                    <br />
                    {branch.phone}
                  </p>
                  <p>
                    <span className="font-bold">Mail:</span>
                    <br />
                    {branch.mail}
                  </p>
                  <p>
                    <span className="font-bold">Timings:</span>
                    <br />
                    {branch.timings}
                  </p>
                  <p className="font-bold">{branch.offers}</p>
                </motion.div>

                {/* Map Column */}
                <motion.div
                  className="h-full min-h-[300px]"
                  variants={mapVariants}
                >
                  <iframe
                    src={branch.mapSrc}
                    width="100%"
                    height="100%"
                    className="rounded-lg border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={branch.name}
                  />
                </motion.div>
              </div>

              {/* Divider */}
              {index < branches.length - 1 && (
                <div className="border-t border-gray-700 my-8"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
