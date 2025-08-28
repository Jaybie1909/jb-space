import React from "react";
import Logo from "../../assets/logo.png";

const Navbar = () => {
  return (
    <>
      <nav
        data-aos="fade-down"
        className="fixed top-0 right-0 w-full z-50 bg-black/20 backdrop-blur-md py-4 sm:py-0 transition-all duration-300"
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <div className="flex items-center gap-4 text-white font-bold text-2xl cursor-pointer group">
              <img 
                src={Logo} 
                alt="Logo" 
                className="w-10 transition-transform duration-300 group-hover:scale-110"
              />
              <span className="transition-colors duration-300 group-hover:text-orange-500">TCJ-SPACE</span>
            </div>

            {/* Navigation Links */}
            <div className="text-white hidden sm:block">
              <ul className="flex items-center gap-6 text-xl py-4">
                {["About", "Technology", "Galaxy", "Satellite"].map((link, idx) => (
                  <li
                    key={idx}
                    className="relative cursor-pointer group transition-all duration-300 hover:text-orange-500"
                  >
                    <a href="#" className="hover:scale-105 transition-transform duration-300">{link}</a>
                    {/* Underline effect */}
                    <span className="absolute left-0 -bottom-1 w-0 h-1 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Login Button */}
            <div>
              <button className="text-white border-2 border-white px-4 py-1 rounded-md hover:bg-white hover:text-black transition-all duration-300 hover:scale-105">
                Login
              </button>
            </div>

          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
