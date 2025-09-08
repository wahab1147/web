import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Enter Your VIN",
      description:
        "Simply input your vehicle's 17-character VIN number into our secure system. You can find the VIN on your dashboard, driver's side door, or vehicle registration documents.",
    },
    {
      title: "Choose Your Report",
      description:
        "Select from our comprehensive report packages ranging from Basic to Premium. Each package includes different levels of detail to meet your specific needs and budget.",
    },
    {
      title: "Secure Payment",
      description:
        "Complete your purchase using our secure PayPal checkout system. All transactions are encrypted and protected with industry-standard security protocols.",
    },
    {
      title: "Instant Email Delivery",
      description:
        "Receive your detailed vehicle history report within 10 minutes directly to your email. No account creation needed - just instant access to critical vehicle information.",
    },
  ];

  const handleStepClick = (index) => {
    setActiveStep(index);
  };

  return (
    <div className="bg-[#121212] py-20">
      <div className="max-w-[1280px] mx-auto px-16 lg:px-8 md:px-8 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-10 md:gap-10 sm:gap-8 items-start">
          {/* Left column - Text content */}
          <div className="order-2 lg:order-1">
            {/* Section intro */}
            <div className="mb-12">
              {/* Eyebrow */}
              <div className="flex items-center mb-6">
                <div className="w-[6px] h-[6px] bg-[#404040] rounded-full mr-3"></div>
                <span className="font-inter font-medium text-[0.875rem] text-white text-opacity-87 opacity-80 tracking-[0.02em]">
                  How It Works
                </span>
              </div>

              {/* Main headline */}
              <h2 className="font-roboto-condensed font-bold text-[3.75rem] lg:text-[3rem] md:text-[3rem] sm:text-[2.25rem] leading-[1.05] text-white text-opacity-87 mb-8">
                Get your vehicle history report in 4 simple steps
              </h2>

              {/* Primary CTA */}
              <div className="mb-12">
                <a
                  href="/get-report"
                  className="group inline-flex items-center bg-white rounded-full hover:bg-[#f5f5f5] active:bg-[#e5e5e5] active:scale-95 hover:transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span className="font-poppins font-medium text-black px-8 py-4">
                    Start Your Report
                  </span>
                  <div className="bg-black group-hover:bg-opacity-90 group-active:bg-opacity-100 rounded-full p-4 ml-3 mr-1 flex items-center justify-center transition-all duration-200">
                    <ArrowRight className="text-white" size={20} />
                  </div>
                </a>
              </div>
            </div>

            {/* Step list */}
            <div className="max-w-[560px]">
              {steps.map((step, index) => (
                <div key={index} className="py-6">
                  <div
                    className="flex items-start space-x-6 cursor-pointer hover:bg-white hover:bg-opacity-5 rounded-lg px-2 py-2 transition-all duration-200 active:bg-white active:bg-opacity-10"
                    onClick={() => handleStepClick(index)}
                    tabIndex={0}
                    role="button"
                    aria-expanded={activeStep === index}
                    aria-label={`Step ${index + 1}: ${step.title}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleStepClick(index);
                      }
                    }}
                  >
                    {/* Step number */}
                    <span className="font-inter font-normal text-[1rem] text-white text-opacity-60 flex-shrink-0 mt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Step content */}
                    <div className="flex-1">
                      <h3 className="font-inter font-semibold text-[1.25rem] text-white text-opacity-87 mb-2">
                        {step.title}
                      </h3>

                      {/* Description - only visible for active step */}
                      {activeStep === index && (
                        <div className="transition-all duration-200 ease-out">
                          <p className="font-inter font-normal text-[1rem] text-white text-opacity-60 max-w-[440px] leading-[1.5] mb-4">
                            {step.description}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="mt-4">
                    {activeStep === index ? (
                      <div className="h-[3px] bg-white w-full max-w-[280px]"></div>
                    ) : (
                      <div className="h-[1px] bg-white bg-opacity-20 w-full"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column - Hero image */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/5027479/pexels-photo-5027479.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Vehicle detail close-up"
                className="w-full h-auto aspect-[4/3] object-cover rounded-[24px] shadow-[0_8px_24px_rgba(0,0,0,0.16)]"
              />
              {/* Dark overlay on image for better contrast */}
              <div className="absolute inset-0 bg-black bg-opacity-40 rounded-[24px]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
