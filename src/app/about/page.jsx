import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Shield, Users, Award, Target } from "lucide-react";

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=400&q=80",
      bio: "15+ years in automotive data and consumer protection"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=400&q=80", 
      bio: "Former senior engineer at major automotive data providers"
    },
    {
      name: "Jennifer Martinez",
      role: "VP of Operations",
      image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=400&q=80",
      bio: "20+ years in automotive industry and customer service"
    }
  ];

  const values = [
    {
      icon: <Shield className="w-8 h-8 text-blue-400" />,
      title: "Trust & Transparency",
      description: "We believe in providing accurate, unbiased vehicle history information with complete transparency about our data sources and methodologies."
    },
    {
      icon: <Users className="w-8 h-8 text-green-400" />,
      title: "Customer First",
      description: "Every decision we make is centered around helping our customers make informed vehicle purchasing decisions with confidence."
    },
    {
      icon: <Award className="w-8 h-8 text-purple-400" />,
      title: "Quality & Accuracy",
      description: "We maintain the highest standards of data quality and accuracy, sourcing from official government records and trusted industry partners."
    },
    {
      icon: <Target className="w-8 h-8 text-red-400" />,
      title: "Innovation",
      description: "We continuously innovate to provide faster, more comprehensive, and user-friendly vehicle history reporting solutions."
    }
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      {/* Hero Section */}
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-1 h-1 bg-gray-600 rounded-full mr-2"></div>
            <span className="font-inter font-semibold text-sm text-white text-opacity-60">
              About VIN Checkar
            </span>
          </div>
          
          <h1 className="font-poppins font-bold text-white text-[clamp(3rem,8vw,5rem)] leading-tight mb-6">
            Trusted vehicle history reports since 2019
          </h1>
          
          <p className="font-roboto text-white text-opacity-80 text-xl max-w-2xl mx-auto mb-12">
            We're dedicated to providing comprehensive, accurate vehicle history information to help car buyers make informed decisions and avoid costly mistakes.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-[#121212] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-6">
                Our Mission
              </h2>
              <p className="text-white text-opacity-80 text-lg mb-6">
                At VIN Checkar, our mission is to empower car buyers with comprehensive, accurate vehicle history information. We believe that everyone deserves to know the complete story of a vehicle before making one of their most important purchases.
              </p>
              <p className="text-white text-opacity-80 text-lg mb-8">
                Founded in 2019, we've served over 1 million customers and helped them avoid purchasing vehicles with hidden problems, saving them millions of dollars in potential repair costs and depreciation.
              </p>
              
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="font-poppins font-bold text-3xl text-blue-400 mb-2">1M+</div>
                  <div className="text-white text-opacity-60 text-sm">Customers Served</div>
                </div>
                <div className="text-center">
                  <div className="font-poppins font-bold text-3xl text-green-400 mb-2">99%</div>
                  <div className="text-white text-opacity-60 text-sm">Data Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="font-poppins font-bold text-3xl text-purple-400 mb-2">5★</div>
                  <div className="text-white text-opacity-60 text-sm">Customer Rating</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=600&q=80"
                alt="Modern office with automotive data displays"
                className="w-full h-auto aspect-[4/3] object-cover rounded-[24px]"
              />
              <div className="absolute inset-0 bg-black bg-opacity-20 rounded-[24px]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-6">
              Our Core Values
            </h2>
            <p className="text-white text-opacity-60 text-lg">
              These principles guide everything we do at VIN Checkar
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-[#1E1E1E] rounded-[20px] p-8">
                <div className="mb-6">
                  {value.icon}
                </div>
                <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-white text-opacity-60 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-[#121212] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-6">
              Meet Our Team
            </h2>
            <p className="text-white text-opacity-60 text-lg">
              Experienced professionals dedicated to automotive data excellence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-[#1E1E1E] rounded-[20px] p-8 text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
                />
                <h3 className="font-poppins font-semibold text-xl text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-400 text-sm font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-white text-opacity-60 text-sm">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust & Security Section */}
      <div className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#1E1E1E] rounded-[24px] p-8 md:p-12">
            <div className="text-center mb-12">
              <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-6">
                Trust & Security
              </h2>
              <p className="text-white text-opacity-60 text-lg max-w-2xl mx-auto">
                Your data security and privacy are our top priorities. We maintain the highest standards of data protection and customer privacy.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-blue-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-black" size={32} />
                </div>
                <h3 className="font-poppins font-semibold text-lg text-white mb-2">
                  SSL Encrypted
                </h3>
                <p className="text-white text-opacity-60 text-sm">
                  All data transmissions are protected with 256-bit SSL encryption
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-black" size={32} />
                </div>
                <h3 className="font-poppins font-semibold text-lg text-white mb-2">
                  GDPR Compliant
                </h3>
                <p className="text-white text-opacity-60 text-sm">
                  Full compliance with international privacy regulations
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-black" size={32} />
                </div>
                <h3 className="font-poppins font-semibold text-lg text-white mb-2">
                  Secure Payments
                </h3>
                <p className="text-white text-opacity-60 text-sm">
                  PCI DSS compliant payment processing through PayPal
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-red-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-black" size={32} />
                </div>
                <h3 className="font-poppins font-semibold text-lg text-white mb-2">
                  Data Protection
                </h3>
                <p className="text-white text-opacity-60 text-sm">
                  We never sell or share your personal information
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#121212] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-6">
            Ready to trust us with your next vehicle purchase?
          </h2>
          <p className="text-white text-opacity-60 text-lg mb-12">
            Join over 1 million customers who have trusted VIN Checkar for accurate, comprehensive vehicle history reports.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/get-report"
              className="inline-flex items-center bg-white rounded-full hover:bg-[#f5f5f5] active:bg-[#e5e5e5] active:scale-95 transition-all duration-200 px-8 py-4"
            >
              <span className="font-poppins font-medium text-black">
                Get Your VIN Report
              </span>
            </a>
            <a
              href="/contact"
              className="inline-flex items-center border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-200 px-8 py-4"
            >
              <span className="font-poppins font-medium">
                Contact Our Team
              </span>
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}