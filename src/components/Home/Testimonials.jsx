import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import img1 from "/images/testimonial1.svg"; // adjust path as needed

const testimonials = [
  {
    name: "Ritu Mishra",
    text: "Absolutely LOVE the services here, everything starting from fixing the appointment to getting the service is top notch. Can't wait to come back!",
    stars: 4,
    image: img1,
  },
  {
    name: "Priya Sharma",
    text: "The stylists at Vave are truly talented. They understood exactly what I wanted and delivered beyond my expectations!",
    stars: 5,
    image: "images/testimonialimg 1.svg",
  },
  {
    name: "Anjali Patel",
    text: "My go-to salon for all hair treatments. Professional service and amazing results every single time.",
    stars: 4,
    image: "images/testimonialimg 2.svg",
  },
  {
    name: "Neha Gupta",
    text: "The ambiance is so relaxing and the staff is extremely friendly. Always leave feeling pampered!",
    stars: 5,
    image: "images/testimonialimg 3.svg",
  },
  {
    name: "Sonia Verma",
    text: "Best haircut I've ever had. The stylist took time to understand my hair type and face shape.",
    stars: 4,
    image: "images/testimonialimg 4.svg",
  },
];

const StarRating = ({ count }) => (
  <div className="flex mt-2">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < count ? "text-yellow-400" : "text-gray-300"}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <polygon points="10,1 12,7 18,7 13,11 15,17 10,13 5,17 7,11 2,7 8,7" />
      </svg>
    ))}
  </div>
);

const cardVariants = {
  enter: { opacity: 0, scale: 0.85, y: 40 },
  center: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
  exit: { opacity: 0, scale: 0.85, y: -40, transition: { duration: 0.4 } },
  side: { opacity: 0.7, scale: 0.92, y: 0, transition: { duration: 0.4 } },
};

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768); // Using 768px as the breakpoint for mobile
    };

    // Initial check
    checkIfMobile();

    // Add event listener for window resize
    window.addEventListener('resize', checkIfMobile);

    // Cleanup
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  useEffect(() => {
    let interval;
    if (isAutoPlaying && !isMobile) { // Only auto-play on non-mobile devices
      interval = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, isMobile]);

  const handleDotClick = (index) => {
    setActiveIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const getVisibleTestimonials = () => {
    if (isMobile) {
      // For mobile, only show the active testimonial
      return [testimonials[activeIndex]];
    }

    // For desktop, show three testimonials (previous, current, next)
    const visible = [];
    const total = testimonials.length;
    visible.push(testimonials[activeIndex]);
    if (activeIndex > 0) {
      visible.unshift(testimonials[activeIndex - 1]);
    } else {
      visible.unshift(testimonials[total - 1]);
    }
    if (activeIndex < total - 1) {
      visible.push(testimonials[activeIndex + 1]);
    } else {
      visible.push(testimonials[0]);
    }
    return visible;
  };

  const visibleTestimonials = getVisibleTestimonials();

  return (
    <div className="flex flex-col max-w-full w-full px-4 sm:px-6 md:px-25 py-8 sm:py-12 md:py-16 bg-gray-950">
      {/* Heading section */}
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl  lg:text-[48px] font-bold  text-[#E8D7D6] mb-4 font-['Cinzel']">
         Loved by Thousands, Styled by Vave
        </h2>
        <p className="text-gray-300 text-lg sm:text-xl md:text-2xl">
      Vave Salon is closer than you think. Choose the location that suits your lifestyle—whether you're looking for a full salon experience or pampering at home.
        </p>
      </div>

      {/* Testimonials container */}
      <div className={`relative flex ${isMobile ? 'justify-center' : 'justify-center items-center'} w-full h-auto ${isMobile ? 'min-h-[400px]' : 'h-[300px] sm:h-[400px] md:h-[500px]'} overflow-hidden mt-6 sm:mt-8`}>
        <div className={`absolute flex ${isMobile ? 'flex-col' : 'flex-row'} justify-center items-center`}>
          {visibleTestimonials.map((testimonial, idx) => {
            const isCenter = isMobile ? true : idx === 1; // Always center on mobile
            
            return (
              <AnimatePresence key={`${testimonial.name}-${activeIndex}-${idx}`}>
                <motion.div
                  key={`${testimonial.name}-${activeIndex}-${idx}`}
                  initial="enter"
                  animate={isCenter ? "center" : "side"}
                  exit="exit"
                  variants={cardVariants}
                  className={`
                    flex flex-col items-center bg-[#6a8372] text-white rounded-3xl shadow-lg px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-10 
                    w-[280px] sm:w-[340px] md:w-[420px]
                    cursor-pointer
                    ${isCenter ? "z-10" : ""}
                    ${!isMobile && idx === 0 ? "-translate-x-10 sm:-translate-x-20" : ""}
                    ${!isMobile && idx === 2 ? "translate-x-10 sm:translate-x-20" : ""}
                  `}
                  onClick={() => {
                    if (!isMobile && !isCenter) {
                      handleDotClick(
                        activeIndex === 0
                          ? testimonials.length - 1
                          : activeIndex === testimonials.length - 1
                          ? 0
                          : isCenter
                          ? activeIndex
                          : idx === 0
                          ? activeIndex - 1
                          : activeIndex + 1
                      );
                    }
                  }}
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-3 sm:mb-4 border-4 border-white shadow-md">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <p className="text-center text-sm sm:text-base md:text-lg mb-4 sm:mb-6">
                    {testimonial.text}
                  </p>
                  <span className="font-bold text-white mb-1 sm:mb-2 text-sm sm:text-base">
                    {testimonial.name.toUpperCase()}
                  </span>
                  <StarRating count={testimonial.stars} />
                </motion.div>
              </AnimatePresence>
            );
          })}
        </div>
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center w-full mt-4 sm:mt-6 md:mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => handleDotClick(i)}
            className={`mx-1 h-2 w-2 sm:h-3 sm:w-3 rounded-full transition-all ${
              i === activeIndex ? "bg-[#c9b7b7] scale-125" : "bg-[#e9e1e1]"
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Testimonials;