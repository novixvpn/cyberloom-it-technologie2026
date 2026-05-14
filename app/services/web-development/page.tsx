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
  color: string;
}

export default function WebDevelopmentPage() {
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

    // Observe all elements with data-card attribute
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
      icon: "📱",
      title: "Responsive Design",
      description:
        "Stunning layouts that adapt perfectly to any device, from mobile phones to large desktop screens.",
    },
    {
      id: 2,
      icon: "🛒",
      title: "E-commerce Solutions",
      description:
        "Complete online store solutions with payment gateways, inventory management, and customer analytics.",
    },
    {
      id: 3,
      icon: "📝",
      title: "Content Management Systems",
      description:
        "Easy-to-use CMS platforms that let you manage your content without technical knowledge.",
    },
    {
      id: 4,
      icon: "🔗",
      title: "API Integration",
      description:
        "Seamless integration with third-party services and APIs to extend your application functionality.",
    },
    {
      id: 5,
      icon: "⚡",
      title: "Performance Optimization",
      description:
        "Lightning-fast load times and optimized code for the best user experience and SEO rankings.",
    },
    {
      id: 6,
      icon: "🔍",
      title: "SEO Optimization",
      description:
        "Built-in SEO best practices to ensure your website ranks high on search engines.",
    },
  ];

  const technologies: Technology[] = [
    { name: "React", icon: "⚛️", color: "from-cyan-500 to-blue-500" },
    { name: "Next.js", icon: "▲", color: "from-gray-800 to-black" },
    { name: "Node.js", icon: "🟢", color: "from-green-500 to-emerald-500" },
    { name: "TypeScript", icon: "🔷", color: "from-blue-600 to-indigo-600" },
    { name: "MongoDB", icon: "🍃", color: "from-green-400 to-green-600" },
    { name: "PostgreSQL", icon: "🐘", color: "from-blue-400 to-blue-700" },
  ];

  const caseStudies = [
    {
      id: 1,
      title: "E-commerce Platform",
      description:
        "Complete online store with 10K+ products and payment integration",
      image: "🛍️",
      category: "E-commerce",
      metrics: "150K+ Users",
    },
    {
      id: 2,
      title: "SaaS Application",
      description:
        "Enterprise SaaS solution with real-time collaboration features",
      image: "☁️",
      category: "SaaS",
      metrics: "50+ Companies",
    },
    {
      id: 3,
      title: "Content Portal",
      description:
        "Media platform with streaming capabilities and user management",
      image: "📺",
      category: "Media",
      metrics: "5M+ Views",
    },
    {
      id: 4,
      title: "Booking System",
      description:
        "Full-stack reservation system with payment and notifications",
      image: "📅",
      category: "Booking",
      metrics: "20K+ Bookings",
    },
  ];

  const nextSlide = () => {
    setCurrentSlider((prev) => (prev + 1) % caseStudies.length);
  };

  const prevSlide = () => {
    setCurrentSlider(
      (prev) => (prev - 1 + caseStudies.length) % caseStudies.length
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full opacity-20 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12 animate-[fadeIn_1s_ease-out]">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Web Development
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Custom websites and web applications built with modern
              technologies for maximum performance and user experience.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Key Features
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyFeatures.map((feature) => (
              <div
                key={feature.id}
                id={`card-${feature.id}`}
                data-card
                data-id={feature.id}
                className={`group relative bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-blue-600 transition-all duration-500 hover:shadow-2xl cursor-pointer transform ${
                  visibleCards.has(feature.id)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: `${feature.id * 100}ms`,
                }}
              >
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-xl"></div>

                {/* Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                  {feature.description}
                </p>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-500 rounded-full"></div>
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
              Technologies We Use
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className={`group bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-blue-600 transition-all duration-300 hover:shadow-lg text-center cursor-pointer transform hover:scale-110 ${
                  visibleCards.has(index + 100) ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  animation: `fadeIn 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div
                  className={`text-5xl mb-4 group-hover:scale-125 transition-transform duration-300`}
                >
                  {tech.icon}
                </div>
                <h3 className="font-bold text-gray-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300">
                  {tech.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies / Portfolio Slider */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Recent Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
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
                {caseStudies.map((project) => (
                  <div key={project.id} className="w-full min-w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                      {/* Image/Icon Side */}
                      <div className="h-96 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-9xl hover:scale-110 transition-transform duration-500">
                        {project.image}
                      </div>

                      {/* Content Side */}
                      <div className="p-8 md:p-12">
                        <span className="text-sm font-bold text-blue-600 uppercase tracking-wider">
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
                        <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold hover:shadow-lg hover:shadow-purple-600/30 transition-all duration-300 transform hover:scale-105">
                          Learn More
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
                className="p-4 bg-white rounded-full border-2 border-gray-300 text-gray-600 hover:border-blue-600 hover:text-blue-600 transition-all duration-300 transform hover:scale-110 shadow-md hover:shadow-lg"
              >
                ←
              </button>

              {/* Dots */}
              <div className="flex gap-3">
                {caseStudies.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlider(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlider
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 w-8"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  ></button>
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="p-4 bg-white rounded-full border-2 border-gray-300 text-gray-600 hover:border-blue-600 hover:text-blue-600 transition-all duration-300 transform hover:scale-110 shadow-md hover:shadow-lg"
              >
                →
              </button>
            </div>

            {/* Slide Counter */}
            <div className="text-center mt-6 text-gray-600 font-semibold">
              {currentSlider + 1} / {caseStudies.length}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚀",
                title: "Fast Development",
                description:
                  "Quick turnaround time without compromising quality",
              },
              {
                icon: "🔒",
                title: "Secure & Scalable",
                description:
                  "Enterprise-grade security and infinite scalability",
              },
              {
                icon: "💬",
                title: "24/7 Support",
                description:
                  "Continuous support and maintenance for peace of mind",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all duration-300 transform hover:scale-105 group"
                style={{
                  animation: `slideUp 0.6s ease-out ${index * 0.15}s both`,
                }}
              >
                <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300">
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
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center relative overflow-hidden group">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
            </div>

            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white mb-6 animate-[fadeIn_1s_ease-out]">
                Ready to Build Something Amazing?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto animate-[slideUp_0.6s_ease-out_0.2s_both]">
                Let&apos;s collaborate to create a web solution that transforms
                your business.
              </p>
              <button className="px-10 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 transform hover:scale-110 animate-[slideUp_0.6s_ease-out_0.4s_both]">
                Start Your Project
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
