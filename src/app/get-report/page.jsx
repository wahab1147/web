import Header from "../../components/Header";
import Footer from "../../components/Footer";
import React, { useState, useEffect } from "react";
import { Shield, CreditCard, Mail, CheckCircle } from "lucide-react";

export default function GetReportPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    vin: "",
    reportType: "standard",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const reportTypes = {
    basic: { name: "Basic", price: 34.99 },
    standard: { name: "Standard", price: 59.99 },
    advanced: { name: "Advanced", price: 79.99 },
    premium: { name: "Premium", price: 99.99 },
  };

  // Pre-fill VIN and plan from URL params
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const vinParam = urlParams.get("vin");
    const planParam = urlParams.get("plan");

    if (vinParam) {
      setFormData((prev) => ({ ...prev, vin: vinParam.toUpperCase() }));
    }

    if (planParam && reportTypes[planParam]) {
      setFormData((prev) => ({ ...prev, reportType: planParam }));
    }
  }, []);

  const handleChange = (e) => {
    let value = e.target.value;

    // Format VIN to uppercase
    if (e.target.name === "vin") {
      value = value.toUpperCase();
    }

    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const result = await response.json();

      if (result.paymentUrl) {
        // Redirect to PayPal for payment
        window.location.href = result.paymentUrl;
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Order submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedReport = reportTypes[formData.reportType];

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-1 h-1 bg-gray-600 rounded-full mr-2"></div>
            <span className="font-inter font-semibold text-sm text-white text-opacity-60">
              Get Your Report
            </span>
          </div>

          <h1 className="font-poppins font-bold text-white text-[clamp(3rem,8vw,5rem)] leading-tight mb-6">
            Get your vehicle history report
          </h1>

          <p className="font-roboto text-white text-opacity-80 text-xl max-w-2xl mx-auto mb-12">
            Enter your information below to get a comprehensive vehicle history
            report delivered instantly to your email.
          </p>

          {/* Trust indicators */}
          <div className="flex items-center justify-center space-x-8 text-sm text-white text-opacity-60">
            <div className="flex items-center">
              <Shield className="mr-2" size={16} />
              Secure Checkout
            </div>
            <div className="flex items-center">
              <Mail className="mr-2" size={16} />
              Instant Email Delivery
            </div>
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={16} />
              Money-Back Guarantee
            </div>
          </div>
        </div>
      </div>

      {/* Order Form */}
      <div className="pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <div className="bg-[#1E1E1E] rounded-[24px] p-8 md:p-12">
                <h2 className="font-poppins font-bold text-2xl md:text-3xl text-white mb-8">
                  Order Information
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Customer Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-white font-medium mb-2"
                      >
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-[#333333] border border-[#404040] rounded-lg text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors"
                        placeholder="Enter first name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-white font-medium mb-2"
                      >
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-[#333333] border border-[#404040] rounded-lg text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors"
                        placeholder="Enter last name"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-white font-medium mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[#333333] border border-[#404040] rounded-lg text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                    <p className="text-white text-opacity-60 text-sm mt-1">
                      Your report will be sent to this email address
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-white font-medium mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#333333] border border-[#404040] rounded-lg text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  {/* VIN Information */}
                  <div className="pt-6 border-t border-[#333333]">
                    <h3 className="font-poppins font-semibold text-xl text-white mb-6">
                      Vehicle Information
                    </h3>

                    <div>
                      <label
                        htmlFor="vin"
                        className="block text-white font-medium mb-2"
                      >
                        VIN Number *
                      </label>
                      <input
                        type="text"
                        id="vin"
                        name="vin"
                        value={formData.vin}
                        onChange={handleChange}
                        required
                        maxLength={17}
                        className="w-full px-4 py-3 bg-[#333333] border border-[#404040] rounded-lg text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors"
                        placeholder="Enter 17-character VIN"
                      />
                      <p className="text-white text-opacity-60 text-sm mt-1">
                        Find your VIN on the dashboard, driver's side door, or
                        registration
                      </p>
                    </div>
                  </div>

                  {/* Report Type Selection */}
                  <div className="pt-6 border-t border-[#333333]">
                    <h3 className="font-poppins font-semibold text-xl text-white mb-6">
                      Choose Your Report Type
                    </h3>

                    <div className="space-y-4">
                      {Object.entries(reportTypes).map(([key, report]) => (
                        <label
                          key={key}
                          className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                            formData.reportType === key
                              ? "border-blue-400 bg-blue-400 bg-opacity-10"
                              : "border-[#404040] bg-[#333333] hover:border-blue-400 hover:bg-blue-400 hover:bg-opacity-5"
                          }`}
                        >
                          <div className="flex items-center">
                            <input
                              type="radio"
                              name="reportType"
                              value={key}
                              checked={formData.reportType === key}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            <div className="flex flex-col">
                              <span className="text-white font-medium">
                                {report.name} Report
                              </span>
                              <span className="text-white text-opacity-60 text-sm">
                                {key === "basic" &&
                                  "Essential vehicle history information"}
                                {key === "standard" &&
                                  "Comprehensive history with service records"}
                                {key === "advanced" &&
                                  "Detailed history with insurance claims"}
                                {key === "premium" &&
                                  "Complete history with premium data sources"}
                              </span>
                            </div>
                          </div>
                          <div className="text-white font-bold text-lg">
                            ${report.price}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Error Message */}
                  {submitStatus === "error" && (
                    <div className="bg-red-400 bg-opacity-20 border border-red-400 rounded-lg p-4">
                      <p className="text-red-400">
                        There was an error processing your order. Please try
                        again or contact support.
                      </p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || formData.vin.length !== 17}
                    className="w-full flex items-center justify-center bg-blue-400 text-black font-medium py-4 rounded-lg hover:bg-blue-300 active:bg-blue-500 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <div className="animate-spin w-5 h-5 border-2 border-black border-t-transparent rounded-full mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      <div className="flex items-center">
                        <CreditCard size={20} className="mr-2" />
                        Proceed to Secure Checkout
                      </div>
                    )}
                  </button>

                  <p className="text-white text-opacity-60 text-sm text-center">
                    You will be redirected to PayPal for secure payment
                    processing
                  </p>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-[#1E1E1E] rounded-[24px] p-8 sticky top-8">
                <h3 className="font-poppins font-bold text-xl text-white mb-6">
                  Order Summary
                </h3>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white text-opacity-80">
                      {selectedReport.name} Report
                    </span>
                    <span className="text-white font-medium">
                      ${selectedReport.price}
                    </span>
                  </div>

                  <div className="border-t border-[#333333] pt-4">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-white font-medium">Total</span>
                      <span className="text-white font-bold">
                        ${selectedReport.price}
                      </span>
                    </div>
                  </div>
                </div>

                {/* What's Included */}
                <div className="mt-8 pt-6 border-t border-[#333333]">
                  <h4 className="font-poppins font-semibold text-white mb-4">
                    What's Included:
                  </h4>
                  <ul className="space-y-2 text-white text-opacity-60 text-sm">
                    <li>✓ Instant email delivery</li>
                    <li>✓ Accident history</li>
                    <li>✓ Title information</li>
                    <li>✓ Ownership records</li>
                    {(formData.reportType === "standard" ||
                      formData.reportType === "advanced" ||
                      formData.reportType === "premium") && (
                      <>
                        <li>✓ Service records</li>
                        <li>✓ Market value estimate</li>
                      </>
                    )}
                    {(formData.reportType === "advanced" ||
                      formData.reportType === "premium") && (
                      <>
                        <li>✓ Insurance claims</li>
                        <li>✓ Lemon/buyback records</li>
                      </>
                    )}
                    {formData.reportType === "premium" && (
                      <>
                        <li>✓ Real-time updates</li>
                        <li>✓ Premium data sources</li>
                      </>
                    )}
                  </ul>
                </div>

                {/* Security badges */}
                <div className="mt-8 pt-6 border-t border-[#333333]">
                  <div className="text-center">
                    <div className="flex justify-center space-x-4 mb-4">
                      <div className="bg-[#333333] px-3 py-1 rounded text-white text-xs">
                        SSL SECURE
                      </div>
                      <div className="bg-[#333333] px-3 py-1 rounded text-white text-xs">
                        PAYPAL PROTECTED
                      </div>
                    </div>
                    <p className="text-white text-opacity-60 text-xs">
                      Your payment is protected by 256-bit SSL encryption
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
