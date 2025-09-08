import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Check, Star } from "lucide-react";

export default function PricingPage() {
  const pricingPlans = [
    {
      name: "Basic",
      price: "$34.99",
      popular: false,
      features: [
        "Basic vehicle history",
        "Accident reports",
        "Title information",
        "Email delivery",
        "24/7 support"
      ]
    },
    {
      name: "Standard", 
      price: "$59.99",
      popular: true,
      features: [
        "Everything in Basic",
        "Service records",
        "Ownership history",
        "Recall information",
        "Market value estimate",
        "Priority support"
      ]
    },
    {
      name: "Advanced",
      price: "$79.99", 
      popular: false,
      features: [
        "Everything in Standard",
        "Detailed maintenance logs",
        "Insurance claims history",
        "Lemon/buyback records",
        "Auction data",
        "Fleet vehicle indicators"
      ]
    },
    {
      name: "Premium",
      price: "$99.99",
      popular: false,
      features: [
        "Everything in Advanced",
        "Real-time updates",
        "Multiple VIN searches",
        "Export to PDF",
        "Premium data sources",
        "Dedicated account manager"
      ]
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
              Transparent Pricing
            </span>
          </div>
          
          <h1 className="font-poppins font-bold text-white text-[clamp(3rem,8vw,5rem)] leading-tight mb-6">
            Choose the perfect plan for your needs
          </h1>
          
          <p className="font-roboto text-white text-opacity-80 text-xl max-w-2xl mx-auto mb-12">
            Get comprehensive vehicle history reports with different levels of detail. All plans include instant email delivery and our money-back guarantee.
          </p>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-[#1E1E1E] rounded-[20px] p-8 ${
                  plan.popular 
                    ? 'ring-2 ring-blue-400 transform scale-105' 
                    : 'hover:bg-[#252525]'
                } transition-all duration-200`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-blue-400 text-black px-4 py-1 rounded-full text-sm font-medium flex items-center">
                      <Star size={14} className="mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}
                
                {/* Plan name */}
                <h3 className="font-poppins font-semibold text-2xl text-white mb-2">
                  {plan.name}
                </h3>
                
                {/* Price */}
                <div className="mb-8">
                  <span className="font-poppins font-bold text-4xl text-white">
                    {plan.price}
                  </span>
                  <span className="text-white text-opacity-60 ml-2">
                    per report
                  </span>
                </div>
                
                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <Check className="text-green-400 flex-shrink-0 mt-0.5" size={16} />
                      <span className="text-white text-opacity-80 text-sm">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                
                {/* CTA Button */}
                <a
                  href={`/get-report?plan=${plan.name.toLowerCase()}`}
                  className={`block w-full text-center py-4 rounded-full font-medium transition-all duration-200 ${
                    plan.popular
                      ? 'bg-blue-400 text-black hover:bg-blue-300'
                      : 'bg-white text-black hover:bg-[#f5f5f5]'
                  } active:scale-95`}
                >
                  Get {plan.name} Report
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-[#121212] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-white text-opacity-60 text-lg">
              Everything you need to know about our pricing and reports
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                What's included in each report?
              </h3>
              <p className="text-white text-opacity-60">
                Each report includes accident history, title status, ownership records, and more. Higher tiers include additional data sources and detailed information.
              </p>
            </div>
            
            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                How fast do I receive my report?
              </h3>
              <p className="text-white text-opacity-60">
                All reports are delivered within 10 minutes via email after payment confirmation. No account creation required.
              </p>
            </div>
            
            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                Is there a money-back guarantee?
              </h3>
              <p className="text-white text-opacity-60">
                Yes! If your report isn't delivered within 10 minutes, contact us within 24 hours for a full refund. Digital products are final sale otherwise.
              </p>
            </div>
            
            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                Can I upgrade my report later?
              </h3>
              <p className="text-white text-opacity-60">
                You'll need to purchase a new report at the higher tier. We recommend choosing the right plan from the start to get all the information you need.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}