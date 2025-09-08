import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="font-poppins font-bold text-white text-[clamp(2rem,5vw,3rem)] leading-tight mb-6">
              Refund Policy
            </h1>
            <p className="text-white text-opacity-60 text-lg">
              Last updated: September 8, 2024
            </p>
          </div>

          <div className="bg-[#1E1E1E] rounded-[24px] p-8 md:p-12 space-y-8">
            <section>
              <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                Digital Product Policy
              </h2>
              <p className="text-white text-opacity-80 leading-relaxed mb-4">
                VIN Checkar reports are digital products delivered instantly via email. Due to the 
                nature of digital products and the immediate delivery of valuable information, 
                all sales are generally final.
              </p>
              <div className="bg-blue-400 bg-opacity-10 border border-blue-400 rounded-lg p-4">
                <p className="text-blue-400 font-medium">
                  <strong>Exception:</strong> If your report is not delivered within 10 minutes 
                  of payment confirmation, you are eligible for a full refund.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                Refund Eligibility
              </h2>
              <p className="text-white text-opacity-80 leading-relaxed mb-4">
                You may be eligible for a refund in the following circumstances:
              </p>
              <ul className="text-white text-opacity-80 space-y-3">
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  Report not delivered within 10 minutes of payment
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  Technical error preventing report generation
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  Duplicate payment for the same VIN and report type
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-3">✓</span>
                  Unauthorized payment (with proper verification)
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                Non-Refundable Situations
              </h2>
              <p className="text-white text-opacity-80 leading-relaxed mb-4">
                Refunds will not be provided in the following cases:
              </p>
              <ul className="text-white text-opacity-80 space-y-3">
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">✗</span>
                  Report successfully delivered and accessed
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">✗</span>
                  Customer dissatisfaction with report content
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">✗</span>
                  Incorrect VIN entered by customer
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">✗</span>
                  Customer changed mind after purchase
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-3">✗</span>
                  Report older than 24 hours (delivery issues must be reported within 24 hours)
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                How to Request a Refund
              </h2>
              <div className="bg-[#121212] rounded-lg p-6">
                <h3 className="font-poppins font-semibold text-lg text-white mb-4">
                  Step 1: Contact Us Within 24 Hours
                </h3>
                <p className="text-white text-opacity-80 mb-4">
                  If your report is not delivered within 10 minutes, contact us immediately 
                  but no later than 24 hours after payment:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <strong className="text-white">Email:</strong>
                    <br />
                    <a href="mailto:support@vincheckar.com" className="text-blue-400 hover:text-blue-300">
                      support@vincheckar.com
                    </a>
                  </div>
                  <div>
                    <strong className="text-white">Phone:</strong>
                    <br />
                    <a href="tel:+18005551234" className="text-blue-400 hover:text-blue-300">
                      (800) 555-1234
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="bg-[#121212] rounded-lg p-6 mt-4">
                <h3 className="font-poppins font-semibold text-lg text-white mb-4">
                  Step 2: Provide Required Information
                </h3>
                <p className="text-white text-opacity-80 mb-4">
                  Include the following information in your refund request:
                </p>
                <ul className="text-white text-opacity-80 space-y-2">
                  <li>• Order number or PayPal transaction ID</li>
                  <li>• Email address used for the purchase</li>
                  <li>• VIN number from the order</li>
                  <li>• Detailed description of the issue</li>
                  <li>• Screenshots if applicable</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                Refund Processing
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-400 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mr-4 mt-1">
                    <span className="text-black text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Review (1-2 business days)</h4>
                    <p className="text-white text-opacity-80">
                      We'll review your request and verify the delivery status of your report.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-400 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mr-4 mt-1">
                    <span className="text-black text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Approval & Processing (3-5 business days)</h4>
                    <p className="text-white text-opacity-80">
                      Approved refunds are processed back to your original payment method via PayPal.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-400 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mr-4 mt-1">
                    <span className="text-black text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Completion (2-10 business days)</h4>
                    <p className="text-white text-opacity-80">
                      You'll receive confirmation and the refund will appear in your account.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                Questions?
              </h2>
              <p className="text-white text-opacity-80 leading-relaxed mb-6">
                If you have questions about our refund policy or need assistance with your order, 
                our customer support team is here to help.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center bg-blue-400 text-black rounded-full hover:bg-blue-300 active:bg-blue-500 active:scale-95 transition-all duration-200 px-6 py-3"
                >
                  Contact Support
                </a>
                <a
                  href="mailto:support@vincheckar.com"
                  className="inline-flex items-center border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-200 px-6 py-3"
                >
                  Email Us
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}