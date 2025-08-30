import React from "react";
import PropTypes from "prop-types";

const HeroSection = ({
  title,
  description,
  bgImage,
  padding = "px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-64",
  height = "h-64 sm:h-72 md:h-80 lg:h-96 xl:h-[520px]",
}) => {
  return (
    <section
      className={`flex justify-center items-center w-full ${height} ${padding}`}
      style={{
        background: `linear-gradient(0deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.28) 100%), url(${bgImage}) lightgray 50% / cover no-repeat`,
      }}
    >
      <div className="text-center w-full max-w-7xl mx-auto">
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 tracking-wide">
          {title}
        </h1>
        <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl font-normal max-w-3xl mx-auto">
          {description}
        </p>
      </div>
    </section>
  );
};

HeroSection.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  bgImage: PropTypes.string.isRequired,
  padding: PropTypes.string,
  height: PropTypes.string,
};

export default HeroSection;