import React, { useState, useEffect } from "react";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const ScrollButton = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = () => {
    const scrollThreshold = document.documentElement.scrollHeight / 2;
    setIsScrolled(window.scrollY > scrollThreshold / 2);
  };

  const handleScrollClick = () => {
    window.scrollTo({
      top: isScrolled ? 0 : document.body.scrollHeight,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      onClick={handleScrollClick}
      aria-label={isScrolled ? "Scroll to top" : "Scroll to bottom"}
      className="
        bg-[#6B867D] text-white border-none cursor-pointer
        rounded-full shadow-md flex items-center justify-center
        transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#5a726a]
        
        /* Base size */
        w-[70px] h-[70px] p-[13px] text-[20px]
        
        /* Breakpoints */
        max-2xl:w-[65px] max-2xl:h-[65px]
        max-xl:w-[60px] max-xl:h-[60px]
        max-lg:w-[55px] max-lg:h-[55px]
        max-md:w-[50px] max-md:h-[50px] max-md:p-[10px] max-md:text-[18px]
        max-sm:w-[45px] max-sm:h-[45px] max-sm:p-[8px] max-sm:text-[16px]
      "
    >
      {isScrolled ? (
        <FaArrowUp className="w-[1em] h-[1em]" />
      ) : (
        <FaArrowDown className="w-[1em] h-[1em]" />
      )}
    </button>
  );
};

export default ScrollButton;