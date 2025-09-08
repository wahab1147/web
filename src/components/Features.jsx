import { Shield, Clock, Award, FileText, Eye, Mail } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <FileText className="w-8 h-8 text-blue-400" />,
      title: "Comprehensive Reports",
      description: "Detailed accident history, service records, title status, and ownership information all in one report."
    },
    {
      icon: <Clock className="w-8 h-8 text-green-400" />,
      title: "Instant Delivery",
      description: "Receive your complete vehicle history report within 10 minutes via email after payment confirmation."
    },
    {
      icon: <Shield className="w-8 h-8 text-purple-400" />,
      title: "99% Accuracy",
      description: "Our data sources include DMV records, insurance companies, and certified repair facilities nationwide."
    },
    {
      icon: <Award className="w-8 h-8 text-yellow-400" />,
      title: "Trusted Platform",
      description: "Over 1 million satisfied customers trust VIN Checkar for their vehicle purchasing decisions."
    },
    {
      icon: <Eye className="w-8 h-8 text-red-400" />,
      title: "Hidden Issues Detection",
      description: "Uncover flood damage, odometer rollbacks, lemon history, and other critical issues before you buy."
    },
    {
      icon: <Mail className="w-8 h-8 text-indigo-400" />,
      title: "Email Only Delivery",
      description: "Reports are delivered securely to your email for privacy and easy access from any device."
    }
  ];

  return (
    <div className="bg-[#121212] py-16 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <div className="w-1 h-1 bg-gray-600 rounded-full mr-2"></div>
            <span className="font-inter font-semibold text-sm md:text-base text-white text-opacity-87">
              Why Choose VIN Checkar
            </span>
          </div>
          
          <h2 className="font-instrument-sans font-bold text-white text-opacity-87 text-[clamp(2.25rem,5vw,4rem)] leading-[0.9] mb-8">
            Professional vehicle reports you can trust
          </h2>
          
          <p className="font-inter text-base md:text-lg text-white text-opacity-60 max-w-2xl mx-auto">
            Get the complete picture before making one of your biggest purchases. Our reports help you make informed decisions with confidence.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-[#1E1E1E] rounded-[20px] p-8 hover:bg-[#252525] transition-all duration-200">
              {/* Icon */}
              <div className="mb-6">
                {feature.icon}
              </div>
              
              {/* Title */}
              <h3 className="font-instrument-sans font-medium text-xl md:text-2xl text-white text-opacity-87 mb-4">
                {feature.title}
              </h3>
              
              {/* Description */}
              <p className="font-inter text-base text-white text-opacity-60 leading-[1.5]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to action section */}
        <div className="text-center mt-16">
          <div className="bg-[#1E1E1E] rounded-[20px] p-8 md:p-12">
            <h3 className="font-instrument-sans font-bold text-2xl md:text-3xl text-white text-opacity-87 mb-4">
              Ready to check your vehicle?
            </h3>
            <p className="font-inter text-base text-white text-opacity-60 mb-8 max-w-xl mx-auto">
              Join over 1 million customers who trust VIN Checkar for accurate, comprehensive vehicle history reports.
            </p>
            <a
              href="/get-report"
              className="inline-flex items-center bg-white rounded-full hover:bg-[#f5f5f5] active:bg-[#e5e5e5] active:scale-95 hover:transform hover:-translate-y-0.5 transition-all duration-200 px-8 py-4"
            >
              <span className="font-poppins font-medium text-black mr-2">
                Get Your Report Now
              </span>
              <div className="bg-black rounded-full p-2 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}