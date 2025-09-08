import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import { XCircle, ArrowLeft, HelpCircle } from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          {/* Cancel Icon */}
          <div className="bg-red-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <XCircle className="text-black" size={40} />
          </div>

          {/* Cancel Message */}
          <h1 className="font-poppins font-bold text-white text-[clamp(2rem,5vw,3rem)] leading-tight mb-6">
            Payment Cancelled
          </h1>
          
          <p className="font-roboto text-white text-opacity-80 text-xl mb-12">
            Your payment was cancelled and no charges were made to your account. You can try again anytime.
          </p>

          {/* Information Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-[#1E1E1E] rounded-[20px] p-6">
              <div className="bg-yellow-400 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="text-black" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-lg text-white mb-2">
                No Charges Made
              </h3>
              <p className="text-white text-opacity-60 text-sm">
                Your payment method was not charged and no order was created
              </p>
            </div>
            
            <div className="bg-[#1E1E1E] rounded-[20px] p-6">
              <div className="bg-blue-400 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <ArrowLeft className="text-black" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-lg text-white mb-2">
                Try Again
              </h3>
              <p className="text-white text-opacity-60 text-sm">
                You can return to complete your order at any time
              </p>
            </div>
          </div>

          {/* Common Reasons */}
          <div className="bg-[#1E1E1E] rounded-[20px] p-8 mb-12 text-left">
            <h2 className="font-poppins font-bold text-xl text-white mb-6 text-center">
              Common reasons for payment cancellation
            </h2>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0 mt-2"></div>
                <p className="text-white text-opacity-80">
                  You clicked the "Cancel" button on the PayPal payment page
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0 mt-2"></div>
                <p className="text-white text-opacity-80">
                  You closed the browser window during payment
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0 mt-2"></div>
                <p className="text-white text-opacity-80">
                  You decided to review the vehicle information before purchasing
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0 mt-2"></div>
                <p className="text-white text-opacity-80">
                  You wanted to compare pricing plans
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/get-report"
                className="inline-flex items-center bg-blue-400 text-black rounded-full hover:bg-blue-300 active:bg-blue-500 active:scale-95 transition-all duration-200 px-8 py-4"
              >
                Try Payment Again
              </a>
              <a
                href="/pricing"
                className="inline-flex items-center border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-200 px-8 py-4"
              >
                View Pricing Plans
              </a>
            </div>
            
            <div className="flex justify-center">
              <a
                href="/"
                className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors"
              >
                <ArrowLeft size={16} className="mr-2" />
                Return to Homepage
              </a>
            </div>
          </div>

          {/* Support Section */}
          <div className="bg-[#121212] rounded-[20px] p-8 mt-12">
            <h3 className="font-poppins font-semibold text-lg text-white mb-4">
              Need Assistance?
            </h3>
            <p className="text-white text-opacity-60 mb-6">
              If you encountered an issue during payment or have questions about our reports, our support team is here to help.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center bg-white text-black rounded-full hover:bg-[#f5f5f5] active:bg-[#e5e5e5] active:scale-95 transition-all duration-200 px-6 py-3"
              >
                Contact Support
              </a>
              <a
                href="tel:+18005551234"
                className="inline-flex items-center border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-200 px-6 py-3"
              >
                Call (800) 555-1234
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}