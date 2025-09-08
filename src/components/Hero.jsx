import { ArrowRight, Shield, Clock, Star } from "lucide-react";
import React, { useState } from "react";

export default function Hero() {
  const [vinNumber, setVinNumber] = useState("");

  const handleVinSubmit = (e) => {
    e.preventDefault();
    if (vinNumber.length >= 17) {
      window.location.href = `/get-report?vin=${vinNumber}`;
    }
  };

  return (
    <div className="min-h-screen bg-black p-6">
      {/* Hero container with rounded corners */}
      <div className="relative h-[calc(100vh-48px)] rounded-[24px] overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1600&q=80)",
          }}
        />

        {/* Dark radial gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 40% 50%, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)",
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 flex items-center h-full px-[clamp(24px,5vw,80px)] pt-24">
          <div className="max-w-4xl">
            {/* Trust indicators */}
            <div className="flex items-center space-x-6 mb-8">
              <div className="flex items-center space-x-2">
                <Shield className="text-green-400" size={20} />
                <span className="text-white text-sm font-medium">
                  Secure & Trusted
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="text-blue-400" size={20} />
                <span className="text-white text-sm font-medium">
                  Instant Delivery
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="text-yellow-400" size={20} />
                <span className="text-white text-sm font-medium">
                  99% Accuracy
                </span>
              </div>
            </div>

            {/* Main headline */}
            <h1 className="font-poppins font-bold text-white text-[clamp(3rem,8vw,6rem)] leading-tight mb-6">
              Unlock the full history of any vehicle
            </h1>

            {/* Subheadline */}
            <p className="font-roboto text-white text-opacity-80 text-xl mb-12 max-w-2xl">
              Get comprehensive vehicle reports including accident history,
              service records, title status, and more. Trusted by over 1 million
              customers nationwide.
            </p>

            {/* VIN Input Form */}
            <form onSubmit={handleVinSubmit} className="mb-8">
              <div className="flex flex-col md:flex-row gap-4 max-w-2xl">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Enter VIN number (17 characters)"
                    value={vinNumber}
                    onChange={(e) => setVinNumber(e.target.value.toUpperCase())}
                    className="w-full px-6 py-4 rounded-full text-black font-medium text-lg border-2 border-transparent focus:border-blue-400 focus:outline-none"
                    maxLength={17}
                  />
                </div>
                <button
                  type="submit"
                  className="group flex items-center bg-white rounded-full hover:bg-[#f5f5f5] active:bg-[#e5e5e5] active:scale-95 hover:transform hover:-translate-y-0.5 transition-all duration-200 px-8 py-4"
                  disabled={vinNumber.length < 17}
                >
                  <span className="font-poppins font-medium text-black mr-2">
                    Get Report
                  </span>
                  <div className="bg-black group-hover:bg-opacity-90 group-active:bg-opacity-100 rounded-full p-2 flex items-center justify-center transition-all duration-200">
                    <ArrowRight className="text-white" size={16} />
                  </div>
                </button>
              </div>
            </form>

            {/* Quick info */}
            <div className="text-white text-opacity-60 text-sm">
              <p>
                ✓ Instant email delivery • ✓ Money-back guarantee • ✓ Secure
                checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
