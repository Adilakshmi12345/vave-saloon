const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 px-4 ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Section */}
        <div className="flex flex-col items-center md:items-center lg:items-start">
          <div className="w-[110px] h-[110px] mr-2 rounded-3xl overflow-hidden">
            <img
              src="vave saloon.jpeg"
              alt="VAVE SALON Logo"
              className="w-[110px] h-[110px] object-cover"
            />
          </div>
          <h2 className="text-3xl lg:text-2xl font-semibold text-center md:text-left font-['Cinzel'] md:w-[240px]">
            STYLE
            
            BEAUTY
        
            EXPRESSION
          </h2>
        </div>

        {/* Center Section */}
        <div className="text-center gap-40 lg:pb-24 lg:text-xl font-['Cinzel']">
          <nav className="mb-4">
            <ul className="flex  flex-col md:flex-row  justify-center space-x-4">
              <li>
                <a href="/" className="hover:underline">
                  HOME
                </a>
              </li>
              <li>
                <a href="/about" className="hover:underline">
                  ABOUT
                </a>
              </li>
              <li>
                <a href="/services" className="hover:underline">
                  SERVICES
                </a>
              </li>
              <li>
                <a href="/gallery" className="hover:underline">
                  GALLERY
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:underline">
                  CONTACT
                </a>
              </li>
            </ul>
          </nav>
          <div className="dotted-line mb-4"></div>
          <h3 className="text-lg font-semibold mb-2 lg:text-2xl">WORKING HOURS</h3>
          <p className="lg:text-xl">Mon–Sun: 10:00 AM – 9:00 PM</p>
        </div>

        {/* Right Section */}
        <div className="text-center md:text-center lg:text-right">
          <h3 className="text-lg font-semibold mb-2 font-['Cinzel'] lg:text-2xl">GET IN TOUCH</h3>
          <p className="mb-1 font-['Poppins']">Vave Salon,</p>
          <p className="mb-1 font-['Poppins']">Hyderabad, Telangana</p>
          <p className="mb-1 font-['Poppins']">Phone: 91 XXXXX XXXXX</p>
          <p className="mb-4 font-['Poppins']">Mail: hello@vavesalon.com</p>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto mt-8 text-center">
        <h3 className="text-lg font-semibold mb-2 lg:text-2xl font-['Cinzel']">GET BEAUTY IN YOUR INBOX</h3>
        <p className="mb-4 font-['poppins']">
          Subscribe for exclusive offers, style tips, and updates from your
          favorite salon family.
        </p>
        <div className="flex justify-center mb-4">
          <input
            type="email"
            placeholder="Enter your Email Address"
            className="bg-transparent border border-gray-500 rounded-l-full px-4 py-2 w-64 text-white focus:outline-none"
          />
          <button className="bg-gray-500 rounded-r-full px-4 py-2">
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M2 5h20l-10 7-10-7zm0 2l10 7 10-7v12H2V7z" />
            </svg>
          </button>
        </div>
        <div className="flex justify-center space-x-4 ">
          <a href="#" className="text-white hover:text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              class="bi bi-facebook w-[32px] h-[32px]"
              viewBox="0 0 16 16"
            >
              <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
            </svg>
          </a>
          <a href="#" className="text-white hover:text-white ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              class="bi bi-instagram w-[32px] h-[32px]"
              viewBox="0 0 16 16"
            >
              <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
            </svg>
          </a>
          <a href="#" className="text-white hover:text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              class="bi bi-youtube w-[32px] h-[32px]"
              viewBox="0 0 16 16"
            >
              <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z" />
            </svg>
          </a>
          <a href="#" className="text-white hover:text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              class="bi bi-twitter w-[32px] h-[32px] "
              viewBox="0 0 16 16"
            >
              <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334q.002-.211-.006-.422A6.7 6.7 0 0 0 16 3.542a6.7 6.7 0 0 1-1.889.518 3.3 3.3 0 0 0 1.447-1.817 6.5 6.5 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.32 9.32 0 0 1-6.767-3.429 3.29 3.29 0 0 0 1.018 4.382A3.3 3.3 0 0 1 .64 6.575v.045a3.29 3.29 0 0 0 2.632 3.218 3.2 3.2 0 0 1-.865.115 3 3 0 0 1-.614-.057 3.28 3.28 0 0 0 3.067 2.277A6.6 6.6 0 0 1 .78 13.58a6 6 0 0 1-.78-.045A9.34 9.34 0 0 0 5.026 15" />
            </svg>
          </a>
        </div>
      </div>
     
      {/* Bottom Section */}
      <div className="max-w-7xl text-sm lg:text-md mx-auto mt-8 flex flex-col md:flex-row justify-between items-center  font-['Cinzel']">
        <p>© 2025 VAVE SALON, ALL RIGHTS RESERVED, DESIGNED BY TECHPIXEL</p>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <a href="#" className="hover:underline">
            PRIVACY POLICY
          </a>
          <span>|</span>
          <a href="#" className="hover:underline">
            TERMS & CONDITIONS
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
