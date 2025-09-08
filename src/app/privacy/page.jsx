import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="font-poppins font-bold text-white text-[clamp(2rem,5vw,3rem)] leading-tight mb-6">
              Privacy Policy
            </h1>
            <p className="text-white text-opacity-60 text-lg">
              Last updated: September 8, 2024
            </p>
          </div>

          <div className="bg-[#1E1E1E] rounded-[24px] p-8 md:p-12 prose prose-invert max-w-none">
            <div className="space-y-8">
              <section>
                <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                  Information We Collect
                </h2>
                <p className="text-white text-opacity-80 leading-relaxed mb-4">
                  When you use VIN Checkar, we collect the following information:
                </p>
                <ul className="text-white text-opacity-80 space-y-2">
                  <li>• Personal information (name, email address, phone number)</li>
                  <li>• Vehicle identification numbers (VINs) for report generation</li>
                  <li>• Payment information (processed securely through PayPal)</li>
                  <li>• Usage data and analytics to improve our services</li>
                </ul>
              </section>

              <section>
                <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                  How We Use Your Information
                </h2>
                <p className="text-white text-opacity-80 leading-relaxed mb-4">
                  We use your information to:
                </p>
                <ul className="text-white text-opacity-80 space-y-2">
                  <li>• Generate and deliver vehicle history reports</li>
                  <li>• Process payments and manage your orders</li>
                  <li>• Provide customer support and respond to inquiries</li>
                  <li>• Improve our services and user experience</li>
                  <li>• Send important updates about our services</li>
                </ul>
              </section>

              <section>
                <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                  Information Sharing
                </h2>
                <p className="text-white text-opacity-80 leading-relaxed mb-4">
                  We do not sell, trade, or share your personal information with third parties except:
                </p>
                <ul className="text-white text-opacity-80 space-y-2">
                  <li>• With your explicit consent</li>
                  <li>• To trusted service providers who help us deliver our services</li>
                  <li>• When required by law or to protect our rights</li>
                  <li>• In connection with a business transfer or merger</li>
                </ul>
              </section>

              <section>
                <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                  Data Security
                </h2>
                <p className="text-white text-opacity-80 leading-relaxed">
                  We implement industry-standard security measures including 256-bit SSL encryption, 
                  secure data storage, and regular security audits to protect your information. 
                  Payment processing is handled by PayPal, which maintains PCI DSS compliance.
                </p>
              </section>

              <section>
                <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                  Your Rights
                </h2>
                <p className="text-white text-opacity-80 leading-relaxed mb-4">
                  You have the right to:
                </p>
                <ul className="text-white text-opacity-80 space-y-2">
                  <li>• Access your personal information</li>
                  <li>• Correct inaccurate information</li>
                  <li>• Request deletion of your data</li>
                  <li>• Opt out of marketing communications</li>
                  <li>• Data portability where applicable</li>
                </ul>
              </section>

              <section>
                <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                  GDPR Compliance
                </h2>
                <p className="text-white text-opacity-80 leading-relaxed">
                  For users in the European Union, we comply with the General Data Protection 
                  Regulation (GDPR). You have additional rights under GDPR, including the right 
                  to lodge a complaint with a supervisory authority.
                </p>
              </section>

              <section>
                <h2 className="font-poppins font-bold text-2xl text-white mb-4">
                  Contact Us
                </h2>
                <p className="text-white text-opacity-80 leading-relaxed">
                  If you have questions about this Privacy Policy or your personal information, 
                  please contact us at privacy@vincheckar.com or call (800) 555-1234.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}