import React from "react";

const branches = [
  {
    name: "Madhapur, Hyderabad",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.409819477823!2d78.382778!3d17.4474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93e2a6b7e2fd%3A0x1c1f7a6c1b7e2e2d!2sMadhapur%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
    services: {
      salon: true,
      home: true,
    },
    button: "Book at Madhapur",
  },
  {
    name: "Gachibowli, Hyderabad",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.409819477823!2d78.382778!3d17.4474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93e2a6b7e2fd%3A0x1c1f7a6c1b7e2e2d!2sGachibowli%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
    services: {
      salon: true,
      home: false,
    },
    button: "Book at Gachibowli",
  },
];

export default function Branches() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center py-12 px-4 sm:px-8 md:px-12 lg:px-20 xl:px-32 2xl:px-48">
      {/* Main Heading */}
      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#E8D7D6] text-center tracking-wide mb-8 font-['Cinzel']"
        style={{ letterSpacing: "1px" }}
      >
        Visit Us at Your Nearest Branch
      </h2>
      <p className="text-white font-['Poppins'] lg:text-2xl text-center mb-6">
        Vave Salon is closer than you think. Choose the location that suits your
        lifestyle—whether you're <br /> looking for a full salon experience or
        pampering at home.
      </p>
      {/* Subheading */}
      <h2 className="text-4xl font-['Cinzel'] font-semibold text-[#D1D9D7] text-center mb-10">
        Our Branches
      </h2>
      {/* Branch Cards */}
      <div
        className="
          flex flex-col gap-5 md:gap-10
          sm:flex-row sm:justify-center
          md:flex-row lg:gap-3
          w-full max-w-7xl
        "
      >
        {branches.map((branch, idx) => (
          <div
            key={branch.name}
            className="
              bg-white rounded-2xl shadow-md border border-gray-100 p-5 flex flex-col items-center
              w-full max-w-[450px]
              mx-auto
              fade-in
              transition-transform duration-300
              hover:scale-105
            
            "
            style={{ animationDelay: `${idx * 0.15}s` }}
          >
            {/* Map */}
            <div className="w-full h-44 rounded-lg overflow-hidden mb-4">
              <iframe
                title={branch.name}
                src={branch.mapSrc}
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen=""
                aria-hidden="false"
                tabIndex="0"
                className="w-full h-full"
              ></iframe>
            </div>
            {/* Branch Name */}
            <div className="text-lg font-bold font-serif text-gray-900 mb-4 text-center">
              {branch.name}
            </div>
            {/* Services */}
            <div className="flex flex-col items-start gap-2 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-green-600 text-xl">✔️</span>
                <span className="text-gray-700 font-medium">
                  Salon Services
                </span>
              </div>
              <div className="flex items-center gap-2">
                {branch.services.home ? (
                  <span className="text-green-600 text-xl">✔️</span>
                ) : (
                  <span className="text-red-600 text-xl">❌</span>
                )}
                <span className="text-gray-700 font-medium">Home Services</span>
              </div>
            </div>
            {/* Book Button */}
            <button className="w-full bg-[#6e8372] hover:bg-[#55705d] text-white font-semibold py-2 rounded-lg transition-colors duration-200">
              {branch.button}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
