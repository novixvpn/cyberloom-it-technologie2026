"use client";

import { useState, useEffect, useRef } from "react";
import Offers from "../components/Services/Offers";
import OurSupports from "../components/Services/OurSupports";
import Link from "next/link";

export default function ServicesPage() {
  const [isVisible] = useState(true);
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

  const services = [
    {
      id: "web-development",
      title: "Web Development",
      icon: "🌐",
      description:
        "Custom websites and web applications built with modern technologies",
      features: [
        "Responsive Design",
        "E-commerce Solutions",
        "Content Management Systems",
        "API Integration",
        "Performance Optimization",
        "SEO Optimization",
      ],
      technologies: [
        "React",
        "Next.js",
        "Node.js",
        "TypeScript",
        "MongoDB",
        "PostgreSQL",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "mobile",
      title: "Mobile App Development",
      icon: "📱",
      description:
        "Native and cross-platform mobile applications for iOS and Android",
      technologies: [
        "React Native",
        "Flutter",
        "Swift",
        "Kotlin",
        "Firebase",
        "Expo",
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "design",
      title: "UI/UX Design",
      icon: "🎨",
      description:
        "Beautiful, intuitive user interfaces that enhance user experience",
      technologies: [
        "Figma",
        "Adobe XD",
        "Sketch",
        "InVision",
        "Principle",
        "Framer",
      ],
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "marketing",
      title: "Marketing Solutions",
      icon: "🛒",
      description:
        "Comprehensive marketing strategies to grow your business and reach your target audience",
      technologies: [
        "Google Analytics",
        // "SEMrush",
        "HubSpot",
        // "Mailchimp",
        "Meta Ads Manager",
        // "Square",
      ],
      color: "from-orange-500 to-red-500",
    },
    {
      id: "cloud",
      title: "Cloud Solutions",
      icon: "☁️",
      description: "Scalable cloud infrastructure and deployment solutions",
      technologies: [
        "AWS",
        "Google Cloud",
        "Azure",
        "Docker",
        "Kubernetes",
        "Terraform",
      ],
      color: "from-indigo-500 to-blue-500",
    },
    {
      id: "maintenance",
      title: "Maintenance & Support",
      icon: "🔧",
      description:
        "Ongoing support and maintenance to keep your applications running smoothly",
      technologies: [
        "Monitoring Tools",
        "CI/CD",
        "Git",
        "Docker",
        "Kubernetes",
        "AWS",
      ],
      color: "from-gray-400 to-slate-300",
    },
    {
      id: "vpn-development",
      title: "VPN Development",
      icon: "🛡️",
      description: "Secure and private VPN solutions tailored to your needs",
      technologies: [
        "OpenVPN",
        "WireGuard",
        "IPSec",
        "Docker",
        "Kubernetes",
        "AWS",
      ],
      color: "from-pink-400 to-blue-300",
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Planning",
      description:
        "We start by understanding your business goals, target audience, and project requirements through detailed consultation.",
      icon: "🔍",
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description:
        "Our team creates wireframes, mockups, and interactive prototypes to visualize your project before development.",
      icon: "✏️",
    },
    {
      step: "03",
      title: "Development & Testing",
      description:
        "We build your solution using the latest technologies and conduct thorough testing to ensure quality.",
      icon: "⚙️",
    },
    {
      step: "04",
      title: "Deployment & Launch",
      description:
        "We deploy your project to production and provide training and documentation for smooth handover.",
      icon: "🚀",
    },
    {
      step: "05",
      title: "Support & Maintenance",
      description:
        "Ongoing support, updates, and maintenance to keep your solution running optimally.",
      icon: "🛠️",
    },
  ];

  const pricingPlans = [
    {
      name: "Basic",
      price: "$999",
      period: "project",
      description: "Perfect for small businesses and startups",
      features: [
        "Up to 5 pages",
        "Responsive design",
        "Basic SEO",
        "Contact form",
        "1 month support",
        "Mobile optimization",
      ],
      color: "border-gray-300",
      buttonColor: "bg-gray-600 hover:bg-gray-700",
    },
    {
      name: "Professional",
      price: "$2,999",
      period: "project",
      description: "Ideal for growing businesses",
      features: [
        "Up to 15 pages",
        "Custom functionality",
        "Advanced SEO",
        "CMS integration",
        "3 months support",
        "Analytics setup",
        "Performance optimization",
      ],
      color: "border-blue-500",
      buttonColor: "bg-blue-600 hover:bg-blue-700",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "quote",
      description: "For large-scale projects and enterprises",
      features: [
        "Unlimited pages",
        "Custom development",
        "Advanced integrations",
        "24/7 support",
        "Dedicated team",
        "Scalable architecture",
        "Security audit",
      ],
      color: "border-purple-500",
      buttonColor: "bg-purple-600 hover:bg-purple-700",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div
            className={`text-center transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Our{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-8">
              Comprehensive digital solutions tailored to your business needs.
              From concept to deployment, we bring your ideas to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Get Started
              </Link>
              <Link
                href="/portfolio"
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* <Offers /> */}

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our comprehensive range of services covers every aspect of digital
              transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                ref={(el) => {
                  sectionRefs.current[service.id] = el;
                }}
                className={`group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-700 transform overflow-hidden cursor-pointer ${
                  visibleSections.has(service.id)
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-10 scale-95"
                } hover:scale-105`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Animated Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-5 transition-all duration-500`}
                ></div>

                {/* Content Container */}
                <div className="relative z-10">
                  <div
                    className={`w-14 h-14 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-all duration-300`}
                  >
                    {service.icon}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 group-hover:text-gray-700 transition-all duration-300">
                    {service.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                      Technologies:
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {service.technologies.slice(0, 4).map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs group-hover:bg-blue-50 group-hover:text-blue-700 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {service.technologies.length > 4 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs group-hover:bg-blue-50 group-hover:text-blue-700 transition-all duration-300">
                          +{service.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  <a
                    href={`/services/${service.id}`}
                    className={`inline-block w-full bg-gradient-to-r ${service.color} text-white py-2 px-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-center text-sm group-hover:brightness-110`}
                  >
                    Learn More
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OurSupports />

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery
              every time.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 hidden lg:block"></div>

            <div className="space-y-12">
              {processSteps.map((step, index) => (
                <div
                  key={step.step}
                  id={`step-${step.step}`}
                  ref={(el) => {
                    sectionRefs.current[`step-${step.step}`] = el;
                  }}
                  className={`flex flex-col lg:flex-row items-center ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  } ${
                    visibleSections.has(`step-${step.step}`)
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 translate-x-10"
                  } transition-all duration-700`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="lg:w-1/2 lg:px-8">
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                          {step.step}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 text-lg">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div className="lg:w-1/2 lg:px-8 mt-8 lg:mt-0">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                        {step.icon}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      {/* <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pricing Plans
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the perfect plan for your project needs. All plans include our quality guarantee.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={plan.name}
                id={`pricing-${plan.name.toLowerCase()}`}
                ref={(el) => { sectionRefs.current[`pricing-${plan.name.toLowerCase()}`] = el; }}
                className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-700 transform ${
                  visibleSections.has(`pricing-${plan.name.toLowerCase()}`) 
                    ? 'opacity-100 translate-y-0 scale-100' 
                    : 'opacity-0 translate-y-10 scale-95'
                } border-2 ${plan.color} ${
                  plan.popular ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    {plan.price}
                    <span className="text-lg text-gray-600 font-normal">/{plan.period}</span>
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full ${plan.buttonColor} text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let&#39;s discuss your requirements and create something amazing
            together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Start Your Project
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Schedule Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
