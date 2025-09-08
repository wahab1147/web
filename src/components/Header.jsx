import { ArrowRight, Menu, X } from "lucide-react";
import React, { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative">
      {/* Fixed Navigation bar */}
      <nav className="fixed top-6 left-6 right-6 z-50 flex items-center justify-between h-[72px] px-[clamp(24px,5vw,80px)] bg-black bg-opacity-20 backdrop-blur-md rounded-[16px]">
        {/* Logo */}
        <a href="/" className="font-poppins font-semibold text-white text-xl">
          VIN Checkar
        </a>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a
            href="/"
            className="font-roboto text-white text-opacity-80 hover:text-opacity-100 hover:text-blue-200 transition-all duration-200"
          >
            Home
          </a>
          <a
            href="/pricing"
            className="font-roboto text-white text-opacity-80 hover:text-opacity-100 hover:text-blue-200 transition-all duration-200"
          >
            Pricing
          </a>
          <a
            href="/sample-report"
            className="font-roboto text-white text-opacity-80 hover:text-opacity-100 hover:text-blue-200 transition-all duration-200"
          >
            Sample Report
          </a>
          <a
            href="/about"
            className="font-roboto text-white text-opacity-80 hover:text-opacity-100 hover:text-blue-200 transition-all duration-200"
          >
            About Us
          </a>
          <a
            href="/contact"
            className="font-roboto text-white text-opacity-80 hover:text-opacity-100 hover:text-blue-200 transition-all duration-200"
          >
            Contact
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white hover:text-blue-200 hover:bg-white hover:bg-opacity-10 p-2 rounded-md transition-all duration-200 active:scale-95"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Get Report button */}
        <a
          href="/get-report"
          className="hidden md:block bg-white text-black font-poppins font-medium px-6 py-3 rounded-full hover:bg-[#f5f5f5] active:bg-[#e5e5e5] active:scale-95 transition-all duration-200"
        >
          Get Report
        </a>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden fixed top-[107px] left-6 right-6 bg-black bg-opacity-90 backdrop-blur-md z-40 rounded-2xl transition-all duration-300 ${isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"}`}
      >
        <div className="flex flex-col space-y-4 p-6">
          <a
            href="/"
            className="font-roboto text-white text-opacity-80 hover:text-opacity-100 hover:text-blue-200 transition-all duration-200 py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </a>
          <a
            href="/pricing"
            className="font-roboto text-white text-opacity-80 hover:text-opacity-100 hover:text-blue-200 transition-all duration-200 py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Pricing
          </a>
          <a
            href="/sample-report"
            className="font-roboto text-white text-opacity-80 hover:text-opacity-100 hover:text-blue-200 transition-all duration-200 py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Sample Report
          </a>
          <a
            href="/about"
            className="font-roboto text-white text-opacity-80 hover:text-opacity-100 hover:text-blue-200 transition-all duration-200 py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            About Us
          </a>
          <a
            href="/contact"
            className="font-roboto text-white text-opacity-80 hover:text-opacity-100 hover:text-blue-200 transition-all duration-200 py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </a>
          <a
            href="/get-report"
            className="bg-white text-black font-poppins font-medium px-6 py-3 rounded-full hover:bg-[#f5f5f5] active:bg-[#e5e5e5] active:scale-95 transition-all duration-200 mt-4 text-center"
            onClick={() => setIsMenuOpen(false)}
          >
            Get Report
          </a>
        </div>
      </div>
    </div>
  );
}
