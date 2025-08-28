import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { HiLocationMarker } from "react-icons/hi";
import { MdCall, MdMessage } from "react-icons/md";

const Footer = () => {
  return (
    <div className="bg-gray-900">
      <section className="max-w-[1200px] mx-auto text-white px-4">
        <div className="grid md:grid-cols-3 py-8 gap-6">

          {/* Column 1 - Newsletter */}
          <div className="py-8 px-4">
            <h1 className="text-2xl sm:text-3xl font-bold mb-3 text-center md:text-left">
              Be Ready To Grow
            </h1>
            <p className="text-gray-400 text-center md:text-left">
              Get exclusive <span className="text-white font-bold">best updates</span> straight to your inbox.
            </p>
            <div className="flex mt-4 justify-center md:justify-start gap-2">
              <input
                className="py-2 px-3 w-full max-w-[250px] border-2 border-gray-700 rounded-md bg-gray-800 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500 transition-all duration-300"
                type="email"
                placeholder="Email"
              />
              <button className="bg-orange-500 hover:bg-orange-500/75 px-6 text-white rounded-md transition-all duration-300 hover:scale-105">
                Ok
              </button>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="py-8 px-4 flex flex-col items-center md:items-start">
            <h1 className="text-xl font-bold mb-4">Quick Links</h1>
            <ul className="flex flex-col gap-3">
              {["Home", "About", "Services", "Login"].map((link, idx) => (
                <li
                  key={idx}
                  className="relative cursor-pointer group transition-all duration-300 hover:pl-3 hover:text-orange-500"
                >
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-orange-500 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                  {link}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Contact Us */}
          <div className="py-8 px-4 flex flex-col items-center md:items-start">
            <h1 className="text-xl font-bold mb-4">Contact Us</h1>
            <div className="flex flex-col gap-3 text-center md:text-left">
              <div className="flex items-center gap-3 hover:text-orange-500 transition-colors duration-300 cursor-pointer">
                <HiLocationMarker className="text-orange-500" />
                <p>Noida, Uttar Pradesh</p>
              </div>
              <div className="flex items-center gap-3 hover:text-orange-500 transition-colors duration-300 cursor-pointer">
                <MdMessage className="text-orange-500" />
                <p>abc@gmail.com</p>
              </div>
              <div className="flex items-center gap-3 hover:text-orange-500 transition-colors duration-300 cursor-pointer">
                <MdCall className="text-orange-500" />
                <p>+91 123456789</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 pb-5 border-t-2 border-gray-700 pt-4">
          <span className="text-sm text-gray-400 text-center sm:text-left">
            © 2025 TCJ-SPACE || Jaybie
          </span>

          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-pink-500 transition-colors duration-300 scale-100 hover:scale-110">
              <FaInstagram className="text-2xl" />
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors duration-300 scale-100 hover:scale-110">
              <FaFacebook className="text-2xl" />
            </a>
            <a href="#" className="hover:text-blue-500 transition-colors duration-300 scale-100 hover:scale-110">
              <FaLinkedin className="text-2xl" />
            </a>
          </div>

          <ul className="flex gap-3 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer transition-colors duration-300">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer transition-colors duration-300">Terms & Conditions</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Footer;
