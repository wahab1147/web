import Header from "../../components/Header";
import Footer from "../../components/Footer";
import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      setSubmitStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Contact form error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-1 h-1 bg-gray-600 rounded-full mr-2"></div>
            <span className="font-inter font-semibold text-sm text-white text-opacity-60">
              Contact Us
            </span>
          </div>

          <h1 className="font-poppins font-bold text-white text-[clamp(3rem,8vw,5rem)] leading-tight mb-6">
            Get in touch with our team
          </h1>

          <p className="font-roboto text-white text-opacity-80 text-xl max-w-2xl mx-auto mb-12">
            Have questions about our vehicle history reports? Need help with an
            order? Our customer support team is here to help you 24/7.
          </p>
        </div>
      </div>

      {/* Contact Content */}
      <div className="pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div className="bg-[#1E1E1E] rounded-[24px] p-8 md:p-12">
              <h2 className="font-poppins font-bold text-2xl md:text-3xl text-white mb-8">
                Contact Information
              </h2>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-400 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-black" size={20} />
                  </div>
                  <div>
                    <h3 className="font-poppins font-semibold text-lg text-white mb-2">
                      Email Support
                    </h3>
                    <p className="text-white text-opacity-60 mb-2">
                      Get help with your reports and account
                    </p>
                    <a
                      href="mailto:support@vincheckar.com"
                      className="text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      support@vincheckar.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-400 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="text-black" size={20} />
                  </div>
                  <div>
                    <h3 className="font-poppins font-semibold text-lg text-white mb-2">
                      Phone Support
                    </h3>
                    <p className="text-white text-opacity-60 mb-2">
                      Available 24/7 for urgent inquiries
                    </p>
                    <a
                      href="tel:+18005551234"
                      className="text-green-400 hover:text-green-300 transition-colors"
                    >
                      (800) 555-1234
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-400 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-black" size={20} />
                  </div>
                  <div>
                    <h3 className="font-poppins font-semibold text-lg text-white mb-2">
                      Office Address
                    </h3>
                    <p className="text-white text-opacity-60">
                      1234 Main Street
                      <br />
                      Denver, Colorado 80202
                      <br />
                      United States
                    </p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="mt-12 pt-8 border-t border-[#333333]">
                <h3 className="font-poppins font-semibold text-lg text-white mb-4">
                  Business Hours
                </h3>
                <div className="space-y-2 text-white text-opacity-60">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM MST</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 4:00 PM MST</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                  <p className="text-sm mt-4 text-blue-400">
                    Email support available 24/7
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#1E1E1E] rounded-[24px] p-8 md:p-12">
              <h2 className="font-poppins font-bold text-2xl md:text-3xl text-white mb-8">
                Send us a message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-white font-medium mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#333333] border border-[#404040] rounded-lg text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors"
                    placeholder="Enter your full name"
                  />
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
                    placeholder="Enter your email address"
                  />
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
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-white font-medium mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-[#333333] border border-[#404040] rounded-lg text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors resize-vertical"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                {/* Status Messages */}
                {submitStatus === "success" && (
                  <div className="bg-green-400 bg-opacity-20 border border-green-400 rounded-lg p-4">
                    <p className="text-green-400">
                      Thank you! Your message has been sent successfully. We'll
                      get back to you within 24 hours.
                    </p>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="bg-red-400 bg-opacity-20 border border-red-400 rounded-lg p-4">
                    <p className="text-red-400">
                      Sorry, there was an error sending your message. Please try
                      again or email us directly at support@vincheckar.com.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center bg-blue-400 text-black font-medium py-4 rounded-lg hover:bg-blue-300 active:bg-blue-500 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <div className="animate-spin w-5 h-5 border-2 border-black border-t-transparent rounded-full mr-2"></div>
                      Sending...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <Send size={20} className="mr-2" />
                      Send Message
                    </div>
                  )}
                </button>
              </form>

              <p className="text-white text-opacity-60 text-sm mt-6">
                * Required fields. We typically respond within 24 hours during
                business days.
              </p>
            </div>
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
              Quick answers to common questions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                How long does it take to get my report?
              </h3>
              <p className="text-white text-opacity-60">
                All reports are delivered within 10 minutes via email after
                payment confirmation. If you don't receive it, contact us
                immediately.
              </p>
            </div>

            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                Can I get a refund if I'm not satisfied?
              </h3>
              <p className="text-white text-opacity-60">
                Digital products are final sale except if your report isn't
                delivered within 10 minutes. Contact us within 24 hours for
                resolution.
              </p>
            </div>

            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                What payment methods do you accept?
              </h3>
              <p className="text-white text-opacity-60">
                We accept all major credit cards and PayPal through our secure
                payment processor. All transactions are encrypted and secure.
              </p>
            </div>

            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                Is my personal information secure?
              </h3>
              <p className="text-white text-opacity-60">
                Yes, we use 256-bit SSL encryption and never sell or share your
                personal information. We're fully GDPR compliant.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
