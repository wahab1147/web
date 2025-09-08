import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Download, FileText, Shield, AlertTriangle, CheckCircle } from "lucide-react";

export default function SampleReportPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      {/* Hero Section */}
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-1 h-1 bg-gray-600 rounded-full mr-2"></div>
            <span className="font-inter font-semibold text-sm text-white text-opacity-60">
              Sample Report
            </span>
          </div>
          
          <h1 className="font-poppins font-bold text-white text-[clamp(3rem,8vw,5rem)] leading-tight mb-6">
            See what you'll get in your VIN report
          </h1>
          
          <p className="font-roboto text-white text-opacity-80 text-xl max-w-2xl mx-auto mb-12">
            Download our sample report to see exactly what information you'll receive. This example shows a comprehensive vehicle history with real data points.
          </p>

          {/* Download Button */}
          <a
            href="/sample-vin-report.pdf"
            download
            className="inline-flex items-center bg-white rounded-full hover:bg-[#f5f5f5] active:bg-[#e5e5e5] active:scale-95 hover:transform hover:-translate-y-0.5 transition-all duration-200 px-8 py-4 mb-8"
          >
            <Download className="mr-3" size={20} />
            <span className="font-poppins font-medium text-black">
              Download Sample Report (PDF)
            </span>
          </a>

          <p className="text-white text-opacity-60 text-sm">
            2.1 MB PDF • Real example with anonymized data
          </p>
        </div>
      </div>

      {/* Report Sections Preview */}
      <div className="bg-[#121212] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-6">
              What's included in every report
            </h2>
            <p className="text-white text-opacity-60 text-lg">
              Each VIN Checkar report contains these critical sections
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Vehicle Overview */}
            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <div className="bg-blue-400 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <FileText className="text-black" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                Vehicle Overview
              </h3>
              <p className="text-white text-opacity-60 mb-6">
                Basic vehicle information including make, model, year, engine type, and manufacturing details.
              </p>
              <ul className="text-white text-opacity-80 text-sm space-y-2">
                <li>• VIN decoding</li>
                <li>• Specifications</li>
                <li>• Manufacturing location</li>
                <li>• Safety ratings</li>
              </ul>
            </div>

            {/* Title History */}
            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <div className="bg-green-400 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Shield className="text-black" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                Title History
              </h3>
              <p className="text-white text-opacity-60 mb-6">
                Complete ownership and title information across all states and jurisdictions.
              </p>
              <ul className="text-white text-opacity-80 text-sm space-y-2">
                <li>• Title status</li>
                <li>• Ownership transfers</li>
                <li>• Lien records</li>
                <li>• Registration history</li>
              </ul>
            </div>

            {/* Accident History */}
            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <div className="bg-red-400 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <AlertTriangle className="text-black" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                Accident History
              </h3>
              <p className="text-white text-opacity-60 mb-6">
                Detailed accident and damage reports from insurance companies and repair facilities.
              </p>
              <ul className="text-white text-opacity-80 text-sm space-y-2">
                <li>• Collision reports</li>
                <li>• Damage severity</li>
                <li>• Insurance claims</li>
                <li>• Repair estimates</li>
              </ul>
            </div>

            {/* Service Records */}
            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <div className="bg-purple-400 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <CheckCircle className="text-black" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                Service Records
              </h3>
              <p className="text-white text-opacity-60 mb-6">
                Maintenance history from dealerships, service centers, and repair shops nationwide.
              </p>
              <ul className="text-white text-opacity-80 text-sm space-y-2">
                <li>• Scheduled maintenance</li>
                <li>• Repair history</li>
                <li>• Recall information</li>
                <li>• Warranty status</li>
              </ul>
            </div>

            {/* Odometer Readings */}
            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <div className="bg-yellow-400 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <FileText className="text-black" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                Odometer Readings
              </h3>
              <p className="text-white text-opacity-60 mb-6">
                Mileage verification and odometer rollback detection from multiple sources.
              </p>
              <ul className="text-white text-opacity-80 text-sm space-y-2">
                <li>• Reading history</li>
                <li>• Rollback detection</li>
                <li>• DMV records</li>
                <li>• Inspection data</li>
              </ul>
            </div>

            {/* Market Value */}
            <div className="bg-[#1E1E1E] rounded-[20px] p-8">
              <div className="bg-indigo-400 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Shield className="text-black" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">
                Market Value
              </h3>
              <p className="text-white text-opacity-60 mb-6">
                Current market value estimates based on condition, mileage, and local market data.
              </p>
              <ul className="text-white text-opacity-80 text-sm space-y-2">
                <li>• Current value</li>
                <li>• Price ranges</li>
                <li>• Market trends</li>
                <li>• Comparable sales</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#1E1E1E] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-6">
            Ready to get your vehicle's history?
          </h2>
          <p className="text-white text-opacity-60 text-lg mb-12">
            See everything that our sample shows and more for your specific vehicle. Get instant access to comprehensive history data.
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
              href="/pricing"
              className="inline-flex items-center border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-200 px-8 py-4"
            >
              <span className="font-poppins font-medium">
                View Pricing Plans
              </span>
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}