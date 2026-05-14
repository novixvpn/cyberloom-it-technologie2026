import FeaturesSection3 from "./components/Home/FaturesSection3";
import FeaturesSection1 from "./components/Home/FeaturesSection1";
import FeaturesSection2 from "./components/Home/FeaturesSection2";
import FeaturesSection4 from "./components/Home/FeaturesSection4";
import HeroSection from "./components/Home/HeroSection";
import Sponsor from "./components/Home/Sponsor";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection1 />
      <FeaturesSection2 />
      <FeaturesSection3 />
      {/* <Sponsor /> */}
      <FeaturesSection4 />
      {/* CTA Section  */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let&apos;s work together to create something amazing that will help
            your business grow.
          </p>
          <a
            href="/contact"
            className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
          >
            Contact Us Today
          </a>
        </div>
      </section>
    </div>
  );
}
