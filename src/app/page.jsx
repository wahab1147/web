import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import VinReportInfo from "../components/VinReportInfo";
import CustomerTestimonials from "../components/CustomerTestimonials";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <VinReportInfo />
      <CustomerTestimonials />
      <Footer />
    </div>
  );
}