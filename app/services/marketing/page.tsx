"use client";

import React, { useEffect, useState } from "react";

interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

interface Technology {
  name: string;
  icon: string;
}

export default function DigitalMarketingPage() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const [currentSlider, setCurrentSlider] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = parseInt(entry.target.getAttribute("data-id") || "0");
            if (id > 0) {
              setVisibleCards((prev) => new Set([...prev, id]));
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll("[data-card]");
    cards.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      cards.forEach((el) => {
        observer.unobserve(el);
      });
    };
  }, []);

  const keyFeatures: Service[] = [
    {
      id: 1,
      icon: "📊",
      title: "SEO Optimization",
      description:
        "Strategic SEO campaigns to boost organic visibility and drive qualified traffic to your website.",
    },
    {
      id: 2,
      icon: "📱",
      title: "Social Media Marketing",
      description:
        "Engaging content and campaigns across all major platforms to build community and brand awareness.",
    },
    {
      id: 3,
      icon: "💰",
      title: "PPC Advertising",
      description:
        "High-ROI paid advertising campaigns on Google Ads, Facebook, and Instagram to drive conversions.",
    },
    {
      id: 4,
      icon: "📧",
      title: "Email Marketing",
      description:
        "Targeted email campaigns with personalization and automation to nurture leads and retain customers.",
    },
    {
      id: 5,
      icon: "✍️",
      title: "Content Marketing",
      description:
        "Compelling and strategic content that attracts, engages, and converts your target audience.",
    },
    {
      id: 6,
      icon: "📈",
      title: "Analytics & Reporting",
      description:
        "In-depth data analysis and transparent reporting to measure ROI and optimize campaigns.",
    },
  ];

  const technologies: Technology[] = [
    { name: "Google Analytics", icon: "📊" },
    { name: "SEMrush", icon: "🎯" },
    { name: "HubSpot", icon: "🚀" },
    { name: "Mailchimp", icon: "📧" },
    { name: "Meta Ads Manager", icon: "📱" },
    { name: "Google Ads", icon: "💰" },
  ];

  const portfolioItems = [
    {
      id: 1,
      title: "E-commerce Growth Campaign",
      description:
        "300% increase in online sales through targeted PPC and SEO strategy",
      image: "🛒",
      category: "E-commerce",
      metrics: "300% Growth",
    },
    {
      id: 2,
      title: "SaaS Lead Generation",
      description:
        "Generated 500+ qualified leads through multi-channel marketing campaign",
      image: "☁️",
      category: "SaaS",
      metrics: "500+ Leads",
    },
    {
      id: 3,
      title: "Brand Awareness Campaign",
      description:
        "Built brand presence across social media with 2M+ impressions",
      image: "🌟",
      category: "Branding",
      metrics: "2M+ Impressions",
    },
    {
      id: 4,
      title: "Local Business Marketing",
      description:
        "Local SEO and Google My Business optimization for increased foot traffic",
      image: "🏪",
      category: "Local",
      metrics: "150% Traffic ↑",
    },
  ];

  const nextSlide = () => {
    setCurrentSlider((prev) => (prev + 1) % portfolioItems.length);
  };

  const prevSlide = () => {
    setCurrentSlider(
      (prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-white to-indigo-50 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-200 rounded-full opacity-20 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12 animate-[fadeIn_1s_ease-out]">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Digital Marketing
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive marketing strategies to grow your business and reach
              your target audience
            </p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyFeatures.map((feature) => (
              <div
                key={feature.id}
                id={`card-${feature.id}`}
                data-card
                data-id={feature.id}
                className={`group relative bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-purple-600 transition-all duration-500 hover:shadow-2xl cursor-pointer transform ${
                  visibleCards.has(feature.id)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: `${feature.id * 100}ms`,
                }}
              >
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-xl"></div>

                {/* Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                  {feature.description}
                </p>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 group-hover:w-full transition-all duration-500 rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Tools & Platforms
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-purple-600 transition-all duration-300 hover:shadow-lg text-center cursor-pointer transform hover:scale-110"
                style={{
                  animation: `fadeIn 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300">
                  {tech.icon}
                </div>
                <h3 className="font-bold text-gray-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-300">
                  {tech.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Slider */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>

          {/* Slider Container */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${currentSlider * 100}%)`,
                }}
              >
                {portfolioItems.map((project) => (
                  <div key={project.id} className="w-full min-w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                      {/* Image/Icon Side */}
                      <div className="h-96 bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center text-9xl hover:scale-110 transition-transform duration-500">
                        {project.image}
                      </div>

                      {/* Content Side */}
                      <div className="p-8 md:p-12">
                        <span className="text-sm font-bold text-purple-600 uppercase tracking-wider">
                          {project.category}
                        </span>
                        <h3 className="text-3xl font-bold text-gray-900 mt-4 mb-4">
                          {project.title}
                        </h3>
                        <p className="text-lg text-gray-600 mb-6">
                          {project.description}
                        </p>
                        <div className="flex items-center gap-4 mb-8">
                          <div className="flex-1 h-1 bg-gray-200 rounded-full"></div>
                          <span className="text-sm font-bold text-gray-600">
                            {project.metrics}
                          </span>
                        </div>
                        <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-bold hover:shadow-lg hover:shadow-indigo-600/30 transition-all duration-300 transform hover:scale-105">
                          View Case Study
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prevSlide}
                className="p-4 bg-white rounded-full border-2 border-gray-300 text-gray-600 hover:border-purple-600 hover:text-purple-600 transition-all duration-300 transform hover:scale-110 shadow-md hover:shadow-lg"
              >
                ←
              </button>

              {/* Dots */}
              <div className="flex gap-3">
                {portfolioItems.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlider(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlider
                        ? "bg-gradient-to-r from-purple-600 to-indigo-600 w-8"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  ></button>
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="p-4 bg-white rounded-full border-2 border-gray-300 text-gray-600 hover:border-purple-600 hover:text-purple-600 transition-all duration-300 transform hover:scale-110 shadow-md hover:shadow-lg"
              >
                →
              </button>
            </div>

            {/* Slide Counter */}
            <div className="text-center mt-6 text-gray-600 font-semibold">
              {currentSlider + 1} / {portfolioItems.length}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Marketing
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "Data-Driven Approach",
                description:
                  "Every strategy backed by analytics and continuous optimization for maximum ROI",
              },
              {
                icon: "📈",
                title: "Proven Results",
                description:
                  "Track record of delivering measurable growth and exceeding client expectations",
              },
              {
                icon: "🤝",
                title: "Transparent Partnership",
                description:
                  "Clear communication with regular reporting and collaborative strategy sessions",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-purple-600 hover:shadow-lg transition-all duration-300 transform hover:scale-105 group"
                style={{
                  animation: `slideUp 0.6s ease-out ${index * 0.15}s both`,
                }}
              >
                <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-12 text-center relative overflow-hidden group">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
            </div>

            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white mb-6 animate-[fadeIn_1s_ease-out]">
                Ready to Grow Your Business?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto animate-[slideUp_0.6s_ease-out_0.2s_both]">
                Let&apos;s create a marketing strategy that drives real results
                and accelerates your growth.
              </p>
              <button className="px-10 py-4 bg-white text-purple-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 transform hover:scale-110 animate-[slideUp_0.6s_ease-out_0.4s_both]">
                Start Marketing Strategy
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
