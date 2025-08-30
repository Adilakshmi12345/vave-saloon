import React, { useState, useEffect } from "react";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";
import { Modal } from "./Contact/Modal";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "SERVICES", href: "/services" },
  { label: "GALLERY", href: "/gallery" },
  { label: "CONTACT", href: "/contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [activeLink, setActiveLink] = useState("/");

  useEffect(() => {
    // Set active link based on current path
    setActiveLink(window.location.pathname);

    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`
      fixed top-0 left-0 w-full z-50
      flex items-center justify-between
      h-[56px] xs:h-[64px] sm:h-[72px] md:h-[80px] 3xl:h-[92px]
      py-2 xs:py-3 px-4 xs:px-8 md:px-16 3xl:px-[120px]
      transition-all duration-300
      ${scrolled ? "bg-black/95 shadow-lg" : "bg-black"}
    `}
    >
      {/* Logo */}
      <div className="flex items-center flex-shrink-0">
        <img
          src="/vave saloon.jpeg"
          alt="Wave Salon Logo"
          className="h-10 xs:h-12 sm:h-14 md:h-16 w-auto object-contain"
        />
      </div>

      {/* Desktop Navigation */}
      <ul
        className="
        hidden md:flex items-center space-x-2 xs:space-x-4 sm:space-x-6 md:space-x-8
      "
      >
        {navLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className={`
                text-white font-semibold tracking-wide transition lg:text-lg xl:text-xl
                text-xs xs:text-sm sm:text-base md:text-[12px] 2xl:text-xl
                hover:text-gray-300
                ${activeLink === link.href ? "bg-[#CDA7A6] rounded-4xl px-5 py-2" : ""}
              `}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Search and CTA - Desktop */}
      <div className="hidden md:flex items-center space-x-2 sm:space-x-4 md:space-x-6">
        <button
          className="
          text-white transition focus:outline-none
          text-lg xs:text-xl sm:text-2xl
          hover:text-gray-300
        "
        >
          <FiSearch />
        </button>
        <button
          className="bg-[#7A9586] text-white font-semibold rounded-full
        px-4 xs:px-6 sm:px-8 py-1 xs:py-2
        text-xs xs:text-sm sm:text-base md:text-[10px] lg:text-lg md:px-12
        hover:bg-[#CDA7A6] transition"
          onClick={() => setShowModal(true)}
        >
          BOOK YOUR APPOINTMENT
        </button>
        {showModal && <Modal onClose={() => setShowModal(false)} />}
      </div>

      {/* Hamburger Menu - Mobile */}
      <button
        className="md:hidden text-white text-2xl focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle Menu"
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-black z-50 flex flex-col items-center py-4 shadow-lg md:hidden">
          <ul className="flex flex-col space-y-4 w-full items-center">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`
                    text-white font-semibold tracking-wide transition
                    text-base xs:text-lg sm:text-xl
                    hover:text-gray-300
                    ${activeLink === link.href ? "text-gray-300" : ""}
                  `}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center space-x-4 mt-4">
            <button className="text-white text-2xl hover:text-gray-300 transition focus:outline-none">
              <FiSearch />
            </button>
            <button
              className="
              bg-[#7A9586] text-white font-semibold rounded-full 
              px-6 py-2 text-base hover:bg-[#CDA7A6] transition
            "
              onClick={() => {
                setMenuOpen(false);
                setShowModal(true);
              }}
            >
              BOOK YOUR APPOINTMENT
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
