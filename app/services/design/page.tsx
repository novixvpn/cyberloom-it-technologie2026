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

export default function UIUXDesignPage() {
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
      icon: "🔍",
      title: "User Research",
      description:
        "Deep understanding of user needs, behaviors, and pain points through comprehensive research methodologies.",
    },
    {
      id: 2,
      icon: "📐",
      title: "Wireframing",
      description:
        "Creating detailed wireframes that define structure and layout before visual design implementation.",
    },
    {
      id: 3,
      icon: "🎨",
      title: "Prototyping",
      description:
        "Interactive prototypes that bring ideas to life and test functionality before development.",
    },
    {
      id: 4,
      icon: "✨",
      title: "Visual Design",
      description:
        "Beautiful and consistent visual design that aligns with brand identity and user expectations.",
    },
    {
      id: 5,
      icon: "👥",
      title: "User Testing",
      description:
        "Comprehensive testing with real users to validate design decisions and identify improvements.",
    },
    {
      id: 6,
      icon: "🏗️",
      title: "Design Systems",
      description:
        "Scalable design systems and component libraries for consistent and efficient design implementation.",
    },
  ];

  const technologies: Technology[] = [
    { name: "Figma", icon: "🎯" },
    { name: "Adobe XD", icon: "🎨" },
    { name: "Sketch", icon: "✏️" },
    { name: "InVision", icon: "📱" },
    { name: "Principle", icon: "⚙️" },
    { name: "Framer", icon: "🎬" },
  ];

  const portfolioItems = [
    {
      id: 1,
      title: "Healthcare App Redesign",
      description: "Complete UX/UI overhaul improving user engagement by 85%",
      image: "🏥",
      category: "Healthcare",
      metrics: "85% Engagement ↑",
    },
    {
      id: 2,
      title: "E-learning Platform",
      description:
        "Intuitive interface for online education with 10K+ daily users",
      image: "📚",
      category: "Education",
      metrics: "10K+ Users",
    },
    {
      id: 3,
      title: "Fintech Dashboard",
      description:
        "Complex financial dashboard with beautiful, accessible design",
      image: "💰",
      category: "Finance",
      metrics: "50+ Features",
    },
    {
      id: 4,
      title: "Social Commerce App",
      description:
        "Social shopping experience combining community and commerce",
      image: "🛍️",
      category: "E-commerce",
      metrics: "2M+ Interactions",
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
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-50 via-white to-orange-50 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-200 rounded-full opacity-20 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12 animate-[fadeIn_1s_ease-out]">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
              UI/UX Design
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Beautiful, intuitive user interfaces that enhance user experience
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
            <div className="w-20 h-1 bg-gradient-to-r from-pink-600 to-orange-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyFeatures.map((feature) => (
              <div
                key={feature.id}
                id={`card-${feature.id}`}
                data-card
                data-id={feature.id}
                className={`group relative bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-pink-600 transition-all duration-500 hover:shadow-2xl cursor-pointer transform ${
                  visibleCards.has(feature.id)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: `${feature.id * 100}ms`,
                }}
              >
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-600 to-orange-600 opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-xl"></div>

                {/* Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r from-pink-600 to-orange-600 transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                  {feature.description}
                </p>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-pink-600 to-orange-600 group-hover:w-full transition-all duration-500 rounded-full"></div>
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
              Technologies
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-pink-600 to-orange-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-pink-600 transition-all duration-300 hover:shadow-lg text-center cursor-pointer transform hover:scale-110"
                style={{
                  animation: `fadeIn 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300">
                  {tech.icon}
                </div>
                <h3 className="font-bold text-gray-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r from-pink-600 to-orange-600 transition-all duration-300">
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
              Our Design Work
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-pink-600 to-orange-600 mx-auto rounded-full"></div>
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
                      <div className="h-96 bg-gradient-to-br from-pink-100 to-orange-100 flex items-center justify-center text-9xl hover:scale-110 transition-transform duration-500">
                        {project.image}
                      </div>

                      {/* Content Side */}
                      <div className="p-8 md:p-12">
                        <span className="text-sm font-bold text-pink-600 uppercase tracking-wider">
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
                        <button className="px-8 py-3 bg-gradient-to-r from-pink-600 to-orange-600 text-white rounded-lg font-bold hover:shadow-lg hover:shadow-orange-600/30 transition-all duration-300 transform hover:scale-105">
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
                className="p-4 bg-white rounded-full border-2 border-gray-300 text-gray-600 hover:border-pink-600 hover:text-pink-600 transition-all duration-300 transform hover:scale-110 shadow-md hover:shadow-lg"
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
                        ? "bg-gradient-to-r from-pink-600 to-orange-600 w-8"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  ></button>
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="p-4 bg-white rounded-full border-2 border-gray-300 text-gray-600 hover:border-pink-600 hover:text-pink-600 transition-all duration-300 transform hover:scale-110 shadow-md hover:shadow-lg"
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
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-50 to-orange-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Design
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-pink-600 to-orange-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "User-Centered Approach",
                description:
                  "Every design decision is backed by research and user insights",
              },
              {
                icon: "⚡",
                title: "Performance & Aesthetics",
                description:
                  "Beautiful designs that are fast, accessible, and mobile-first",
              },
              {
                icon: "🔄",
                title: "Collaborative Process",
                description:
                  "Transparent communication and iterative design refinement",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-pink-600 hover:shadow-lg transition-all duration-300 transform hover:scale-105 group"
                style={{
                  animation: `slideUp 0.6s ease-out ${index * 0.15}s both`,
                }}
              >
                <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r from-pink-600 to-orange-600 transition-all duration-300">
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
          <div className="bg-gradient-to-r from-pink-600 to-orange-600 rounded-2xl p-12 text-center relative overflow-hidden group">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
            </div>

            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white mb-6 animate-[fadeIn_1s_ease-out]">
                Let&apos;s Create Something Beautiful
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto animate-[slideUp_0.6s_ease-out_0.2s_both]">
                Transform your digital presence with exceptional design that
                users love.
              </p>
              <button className="px-10 py-4 bg-white text-pink-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 transform hover:scale-110 animate-[slideUp_0.6s_ease-out_0.4s_both]">
                Start Design Project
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
