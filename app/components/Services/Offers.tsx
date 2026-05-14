"use client";

import { useState, useEffect, useRef } from "react";

export default function Offers() {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(
    new Set()
  );
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const serviceCategories = [
    {
      id: "hr-services",
      title: "HR Services",
      icon: "👥",
      color: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
      offers: [
        {
          id: "executive-search",
          title: "Executive Search",
          description:
            "Find top-level candidates for your organization, ensuring the ideal match through comprehensive screening and assessment.",
        },
        {
          id: "senior-mid-management",
          title: "Senior and Mid Management Hiring",
          description:
            "Senior management search and selection with due diligence process to ensure the right fit for your organization.",
        },
        {
          id: "rpo",
          title: "Recruitment Process Outsourcing",
          description:
            "Streamline your recruitment efforts in a dedicated space that can manage multiple requirements efficiently.",
        },
        {
          id: "resource-augmentation",
          title: "Resource Augmentation",
          description:
            "Enhance your workforce by sourcing skilled professionals on a project basis to address time or skillset-based needs.",
        },
      ],
    },
    {
      id: "amazon",
      title: "Amazon",
      icon: "📦",
      color: "from-orange-500 to-yellow-500",
      bgGradient: "from-orange-50 to-yellow-50",
      offers: [
        {
          id: "amazon-launch",
          title: "Launch Products Into Marketplace Properly",
          description:
            "An integrated approach to help you get maximum visibility for your products through PPC, SEO and other channels.",
        },
        {
          id: "amazon-consult",
          title: "Consult On Production",
          description:
            "Expert guidance on product manufacturing, shipping, or any part of your supply chain to ensure quality and timely delivery.",
        },
        {
          id: "amazon-list",
          title: "List Products On Any Platform",
          description:
            "Optimize your product listings across multiple marketplaces for maximum visibility and sales.",
        },
        {
          id: "amazon-source",
          title: "Find Your Product Source",
          description:
            "Connect with verified suppliers and manufacturers to source quality products for your business.",
        },
      ],
    },
    {
      id: "web-development",
      title: "Web Development",
      icon: "🌐",
      color: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50",
      offers: [
        {
          id: "web-design",
          title: "Design Your Website Or Online Store",
          description:
            "Create a professional website that represents your brand and drives conversions with modern design principles.",
        },
        {
          id: "web-develop",
          title: "Develop Your Website Or App",
          description:
            "Build robust web applications using cutting-edge technologies and best practices.",
        },
        {
          id: "web-enhance",
          title: "Enhance User Experience and Conversions",
          description:
            "Optimize your website for better user engagement and higher conversion rates through data-driven improvements.",
        },
        {
          id: "web-collaborate",
          title: "Collaborate With Other Developers",
          description:
            "Work with our team of experienced developers to bring your vision to life.",
        },
      ],
    },
    {
      id: "graphic-design",
      title: "Graphic Design",
      icon: "🎨",
      color: "from-green-500 to-emerald-500",
      bgGradient: "from-green-50 to-emerald-50",
      offers: [
        {
          id: "design-logo",
          title: "Create New Or Redesign Your Logo",
          description:
            "Professional logo design services to establish or refresh your brand identity.",
        },
        {
          id: "design-infographics",
          title: "Create Infographics",
          description:
            "Transform complex information into visually appealing and easy-to-understand graphics.",
        },
      ],
    },
    {
      id: "digital-marketing",
      title: "Digital Marketing",
      icon: "📈",
      color: "from-indigo-500 to-blue-500",
      bgGradient: "from-indigo-50 to-blue-50",
      offers: [
        {
          id: "marketing-strategy",
          title: "Create a Marketing Plan And Strategy",
          description:
            "Develop comprehensive marketing strategies to achieve your business goals.",
        },
        {
          id: "email-marketing",
          title: "Email Marketing",
          description:
            "Design and implement effective email campaigns to engage your audience.",
        },
      ],
    },
    {
      id: "copywriting",
      title: "Copywriting",
      icon: "✍️",
      color: "from-red-500 to-pink-500",
      bgGradient: "from-red-50 to-pink-50",
      offers: [
        {
          id: "copy-response",
          title: "Write A Direct Response Copy",
          description:
            "Craft compelling copy that drives action and generates leads.",
        },
        {
          id: "copy-funnels",
          title: "Write Sales Funnels & Videos",
          description:
            "Create engaging sales funnels and video scripts that convert.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        {/* <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Service Offers
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions across multiple domains to help your business thrive
          </p>
        </div> */}

        {/* Service Categories */}
        <div className="space-y-24">
          {serviceCategories.map((category, categoryIndex) => (
            <div key={category.id} className="relative">
              {/* Category Header */}
              <div
                id={`category-${category.id}`}
                ref={(el) => {
                  sectionRefs.current[`category-${category.id}`] = el;
                }}
                className={`text-center mb-12 transition-all duration-1000 ${
                  visibleSections.has(`category-${category.id}`)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
              >
                <div className="inline-flex items-center justify-center space-x-4 mb-4">
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center text-4xl shadow-lg transform hover:scale-110 transition-transform duration-300`}
                  >
                    {category.icon}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
                    {category.title}
                  </h3>
                </div>
                <div
                  className={`h-1 w-24 bg-gradient-to-r ${category.color} mx-auto rounded-full`}
                ></div>
              </div>

              {/* Offers Grid */}
              <div
                className={`bg-gradient-to-br ${category.bgGradient} rounded-3xl p-8 md:p-12 shadow-xl`}
              >
                <div
                  className={`grid grid-cols-1 md:grid-cols-2 ${
                    category.offers.length === 2
                      ? "lg:grid-cols-2 max-w-4xl mx-auto"
                      : "lg:grid-cols-2"
                  } gap-6`}
                >
                  {category.offers.map((offer, offerIndex) => {
                    const offerId = `${category.id}-${offer.id}`;
                    return (
                      <div
                        key={offer.id}
                        id={offerId}
                        ref={(el) => {
                          sectionRefs.current[offerId] = el;
                        }}
                        className={`group relative bg-white rounded-2xl p-6 md:p-8 shadow-md hover:shadow-2xl transition-all duration-700 transform ${
                          visibleSections.has(offerId)
                            ? "opacity-100 translate-y-0 scale-100"
                            : "opacity-0 translate-y-10 scale-95"
                        } hover:scale-105 border-2 border-gray-100 hover:border-blue-300`}
                        style={{
                          transitionDelay: `${
                            categoryIndex * 200 + offerIndex * 100
                          }ms`,
                        }}
                      >
                        {/* Gradient Overlay on Hover */}
                        <div
                          className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300 pointer-events-none`}
                          style={{ zIndex: 0 }}
                        ></div>

                        {/* Card Content */}
                        <div className="relative z-10">
                          {/* Card Icon */}
                          <div
                            className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center text-2xl mb-4 transform group-hover:rotate-6 transition-transform duration-300`}
                          >
                            {category.icon}
                          </div>

                          {/* Card Title */}
                          <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                            {offer.title}
                          </h4>

                          {/* Card Description */}
                          <p className="text-gray-600 leading-relaxed mb-4">
                            {offer.description}
                          </p>

                          {/* Hover Arrow */}
                          <div className="flex items-center text-transparent group-hover:text-blue-600 transition-all duration-300 mt-4">
                            <span className="text-sm font-semibold mr-2">
                              Learn More
                            </span>
                            <svg
                              className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 7l5 5m0 0l-5 5m5-5H6"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 shadow-2xl transform hover:scale-105 transition-all duration-300">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Let&#39;s discuss how we can help you achieve your business goals
              with our comprehensive service offerings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Contact Us Today
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300">
                View All Services
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
