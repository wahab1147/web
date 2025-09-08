import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CustomerTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote:
        "The VIN report was incredibly detailed and helped me make a confident purchase decision. Every aspect of the vehicle's history was clearly documented and easy to understand.",
      authorName: "Sarah L.",
      authorRole: "Auto Dealer",
      image:
        "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      quote:
        "Outstanding service and comprehensive reporting. The accident history section saved me from purchasing a problematic vehicle. Worth every penny for the peace of mind.",
      authorName: "Michael R.",
      authorRole: "Car Buyer",
      image:
        "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      quote:
        "Professional, fast, and reliable. The maintenance records gave me complete confidence in my purchase decision. I'll definitely use VIN Checkar for all future vehicle purchases.",
      authorName: "Jennifer K.",
      authorRole: "Fleet Manager",
      image:
        "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1,
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="py-20 bg-[#121212]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Intro copy row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
          <div className="mb-8 lg:mb-0">
            {/* Eyebrow */}
            <div className="flex items-center mb-4">
              <span className="text-white text-opacity-60 mr-2">•</span>
              <span className="font-inter font-medium text-sm text-white text-opacity-60 tracking-tight">
                Customer Testimonials
              </span>
            </div>

            {/* Main headline */}
            <h2 className="font-inter font-semibold text-[clamp(36px,8vw,56px)] text-white text-opacity-87 leading-tight tracking-[-0.02em]">
              Hear what our customers say
            </h2>
          </div>

          {/* Navigation controls */}
          <div className="flex space-x-3">
            <button
              onClick={goToPrevious}
              className="w-10 h-10 bg-[#1E1E1E] border border-[#404040] rounded-xl flex items-center justify-center hover:bg-white hover:text-black hover:shadow-[0_4px_8px_rgba(0,0,0,0.05)] active:bg-[#f0f0f0] active:scale-95 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={goToNext}
              className="w-10 h-10 bg-[#1E1E1E] border border-[#404040] rounded-xl flex items-center justify-center hover:bg-white hover:text-black hover:shadow-[0_4px_8px_rgba(0,0,0,0.05)] active:bg-[#f0f0f0] active:scale-95 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-all duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Testimonial card */}
          <div className="bg-[#1E1E1E] rounded-[20px] p-6 md:p-12 flex flex-col justify-between h-full">
            {/* VIN Checkar logo placeholder */}
            <div className="mb-8">
              <div className="text-white font-poppins font-semibold text-xl">
                VIN Checkar
              </div>
            </div>

            {/* Quote */}
            <div className="flex-grow flex items-center mb-12">
              <blockquote className="font-inter font-normal text-[clamp(22px,5vw,28px)] text-white text-opacity-87 leading-[1.4] max-w-[560px]">
                "{currentTestimonial.quote}"
              </blockquote>
            </div>

            {/* Author */}
            <div className="font-inter text-sm tracking-[0.15px]">
              <span className="text-white text-opacity-87 mr-1">—</span>
              <span className="font-bold text-white text-opacity-87">
                {currentTestimonial.authorName}
              </span>
              <span className="text-white text-opacity-60 ml-1">
                {currentTestimonial.authorRole}
              </span>
            </div>
          </div>

          {/* Photography card */}
          <div className="relative rounded-[20px] overflow-hidden h-[400px] lg:h-auto">
            <img
              src={currentTestimonial.image}
              alt="Customer testimonial"
              className="w-full h-full object-cover"
            />
            {/* Dark overlay on image for better contrast */}
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          </div>
        </div>
      </div>

      {/* Smooth sliding animation styles */}
      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
