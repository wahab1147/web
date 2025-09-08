import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import { CheckCircle, Mail, Clock } from "lucide-react";

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="bg-green-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="text-black" size={40} />
          </div>

          {/* Success Message */}
          <h1 className="font-poppins font-bold text-white text-[clamp(2rem,5vw,3rem)] leading-tight mb-6">
            Payment Successful!
          </h1>
          
          <p className="font-roboto text-white text-opacity-80 text-xl mb-12">
            Thank you for your order. Your vehicle history report is being generated and will be delivered to your email within 10 minutes.
          </p>

          {/* Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-[#1E1E1E] rounded-[20px] p-6">
              <div className="bg-blue-400 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Mail className="text-black" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-lg text-white mb-2">
                Email Delivery
              </h3>
              <p className="text-white text-opacity-60 text-sm">
                Your report will be sent to your email address within 10 minutes
              </p>
            </div>
            
            <div className="bg-[#1E1E1E] rounded-[20px] p-6">
              <div className="bg-green-400 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="text-black" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-lg text-white mb-2">
                Processing Time
              </h3>
              <p className="text-white text-opacity-60 text-sm">
                Reports are typically delivered within 5-10 minutes
              </p>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-[#1E1E1E] rounded-[20px] p-8 mb-12">
            <h2 className="font-poppins font-bold text-xl text-white mb-6">
              What happens next?
            </h2>
            
            <div className="space-y-4 text-left">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-400 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-black text-xs font-bold">1</span>
                </div>
                <p className="text-white text-opacity-80">
                  Our system is now generating your comprehensive vehicle history report
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-blue-400 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-black text-xs font-bold">2</span>
                </div>
                <p className="text-white text-opacity-80">
                  The report will be compiled into a professional PDF document
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-blue-400 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-black text-xs font-bold">3</span>
                </div>
                <p className="text-white text-opacity-80">
                  You'll receive an email with your report attached within 10 minutes
                </p>
              </div>
            </div>
          </div>

          {/* Support Information */}
          <div className="bg-[#121212] rounded-[20px] p-8">
            <h3 className="font-poppins font-semibold text-lg text-white mb-4">
              Need Help?
            </h3>
            <p className="text-white text-opacity-60 mb-6">
              If you don't receive your report within 10 minutes, or if you have any questions, please contact our support team.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:support@vincheckar.com"
                className="inline-flex items-center bg-blue-400 text-black rounded-full hover:bg-blue-300 active:bg-blue-500 active:scale-95 transition-all duration-200 px-6 py-3"
              >
                <Mail size={16} className="mr-2" />
                Email Support
              </a>
              <a
                href="tel:+18005551234"
                className="inline-flex items-center border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-200 px-6 py-3"
              >
                Call (800) 555-1234
              </a>
            </div>
          </div>

          {/* Back to Home */}
          <div className="mt-12">
            <a
              href="/"
              className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors"
            >
              ← Return to Homepage
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}