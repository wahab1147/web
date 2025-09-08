import { ArrowRight, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      {/* Main footer content with card-like appearance */}
      <div className="rounded-t-[24px] pt-16 md:pt-20 lg:pt-24 pb-12 md:pb-16 lg:pb-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Main grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left side - CTA block */}
            <div className="lg:col-span-6">
              {/* Eyebrow */}
              <div className="flex items-center mb-8">
                <div className="w-[6px] h-[6px] bg-[#6D6D6D] rounded-full mr-3"></div>
                <span className="font-inter font-medium text-[14px] text-[#6D6D6D] tracking-[0.15px]">
                  Get Started Today
                </span>
              </div>

              {/* Headline */}
              <h2 className="font-poppins font-semibold text-[clamp(28px,5vw,48px)] text-white leading-[1.1] mb-10">
                Ready to check your vehicle's history?
              </h2>

              {/* CTA button */}
              <a
                href="/get-report"
                className="group inline-flex items-center bg-white rounded-full ml-3 mr-1 hover:bg-[#f5f5f5] active:bg-[#e5e5e5] active:scale-95 transition-all duration-200 overflow-hidden"
              >
                <span className="font-inter font-medium text-[18px] text-[#111111] px-6 py-3">
                  Get VIN Report
                </span>
                <div className="w-12 h-12 bg-[#111111] mr-0.5 group-hover:bg-opacity-90 group-active:bg-opacity-100 border border-white rounded-full flex items-center justify-center transition-all duration-200">
                  <ArrowRight
                    className="text-white transition-colors duration-200"
                    size={18}
                  />
                </div>
              </a>
            </div>

            {/* Right side - Footer navigation */}
            <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Navigation column */}
              <div>
                <div className="border-t border-[#1A1A1A] pt-6">
                  <h3 className="font-inter font-medium text-[14px] text-[#CFCFCF] mb-6">
                    Navigation
                  </h3>
                  <nav className="space-y-3">
                    <a
                      href="/"
                      className="block font-inter text-[14px] text-white hover:opacity-70 hover:underline transition-all duration-200"
                    >
                      Home
                    </a>
                    <a
                      href="/pricing"
                      className="block font-inter text-[14px] text-white hover:opacity-70 hover:underline transition-all duration-200"
                    >
                      Pricing
                    </a>
                    <a
                      href="/sample-report"
                      className="block font-inter text-[14px] text-white hover:opacity-70 hover:underline transition-all duration-200"
                    >
                      Sample Report
                    </a>
                    <a
                      href="/about"
                      className="block font-inter text-[14px] text-white hover:opacity-70 hover:underline transition-all duration-200"
                    >
                      About Us
                    </a>
                    <a
                      href="/contact"
                      className="block font-inter text-[14px] text-white hover:opacity-70 hover:underline transition-all duration-200"
                    >
                      Contact
                    </a>
                  </nav>
                </div>
              </div>

              {/* Visit Our Office column */}
              <div>
                <div className="border-t border-[#1A1A1A] pt-6">
                  <h3 className="font-inter font-medium text-[14px] text-[#CFCFCF] mb-6">
                    Visit Our Office
                  </h3>
                  <div className="flex items-start space-x-3">
                    <MapPin
                      className="text-white mt-0.5 flex-shrink-0"
                      size={16}
                    />
                    <div className="font-inter text-[14px] text-white leading-relaxed">
                      1234 Main Street,
                      <br />
                      Denver, Colorado 80202
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Us column */}
              <div>
                <div className="border-t border-[#1A1A1A] pt-6">
                  <h3 className="font-inter font-medium text-[14px] text-[#CFCFCF] mb-6">
                    Contact Us
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Phone className="text-white flex-shrink-0" size={16} />
                      <a
                        href="tel:+18005551234"
                        className="font-inter text-[14px] text-white hover:opacity-70 hover:underline transition-all duration-200"
                      >
                        (800) 555-1234
                      </a>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="text-white flex-shrink-0" size={16} />
                      <a
                        href="mailto:support@vincheckar.com"
                        className="font-inter text-[14px] text-white hover:opacity-70 hover:underline transition-all duration-200"
                      >
                        support@vincheckar.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1A1A1A] py-6">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="font-inter text-[14px] text-[#CFCFCF]">
              © 2024 VIN Checkar. All Rights Reserved.
            </div>
            <div className="flex space-x-8">
              <a
                href="/privacy"
                className="font-inter text-[14px] text-white opacity-80 hover:opacity-100 hover:underline transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="font-inter text-[14px] text-white opacity-80 hover:opacity-100 hover:underline transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              >
                Terms & Conditions
              </a>
              <a
                href="/refund"
                className="font-inter text-[14px] text-white opacity-80 hover:opacity-100 hover:underline transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              >
                Refund Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}