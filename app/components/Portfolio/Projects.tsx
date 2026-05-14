import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  technologies: string[];
  features: string[];
  client: string;
  duration: string;
  status: string;
  color: string;
  gradient: string;
}

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(
    new Set()
  );
  const [activeFilter, setActiveFilter] = useState("all");
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    // Defer the state update to the next animation frame to avoid synchronous setState in the effect
    requestAnimationFrame(() => setIsVisible(true));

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

  const categories = [
    { id: "all", name: "All Projects", count: 12 },
    { id: "web", name: "Web Development", count: 6 },
    { id: "mobile", name: "Mobile Apps", count: 3 },
    { id: "ecommerce", name: "E-commerce", count: 3 },
  ];

  const projects: Project[] = [
    {
      id: "ecommerce-platform",
      title: "Victorsbd Academy",
      category: "ecommerce",
      description: " A Complete Educational Platform.",
      image: "🛒",
      link: "/portfolio/victorsbd-academy",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
      features: [
        "Multi-vendor Support",
        "Payment Gateway",
        "Inventory Management",
        "Admin Dashboard",
        "Mobile Responsive",
      ],
      client: "TechStore BD",
      duration: "3 months",
      status: "Live",
      color: "from-blue-500 to-cyan-500",
      gradient: "bg-gradient-to-br from-blue-500 to-cyan-500",
    },
    {
      id: "healthcare-app",
      title: "Healthcare Management App",
      category: "mobile",
      description:
        "A mobile application for healthcare providers to manage patients, appointments, and medical records efficiently.",
      image: "🏥",
      link: "/portfolio/healthcare-app",
      technologies: ["React Native", "Firebase", "Node.js", "MongoDB", "JWT"],
      features: [
        "Patient Management",
        "Appointment Booking",
        "Medical Records",
        "Push Notifications",
        "Offline Support",
      ],
      client: "MedCare Solutions",
      duration: "4 months",
      status: "Live",
      color: "from-green-500 to-emerald-500",
      gradient: "bg-gradient-to-br from-green-500 to-emerald-500",
    },
    {
      id: "corporate-website",
      title: "Corporate Website",
      category: "web",
      description:
        "A modern, responsive corporate website with CMS integration and advanced SEO optimization.",
      image: "🏢",
      link: "/portfolio/corporate-website",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Strapi",
        "Vercel",
      ],
      features: [
        "Responsive Design",
        "CMS Integration",
        "SEO Optimized",
        "Fast Loading",
        "Contact Forms",
      ],
      client: "GlobalTech Corp",
      duration: "2 months",
      status: "Live",
      color: "from-purple-500 to-pink-500",
      gradient: "bg-gradient-to-br from-purple-500 to-pink-500",
    },
    {
      id: "food-delivery",
      title: "Food Delivery App",
      category: "mobile",
      description:
        "A complete food delivery solution with real-time tracking, payment integration, and restaurant management.",
      image: "🍕",
      link: "/portfolio/food-delivery",
      technologies: ["Flutter", "Firebase", "Google Maps", "Stripe", "Node.js"],
      features: [
        "Real-time Tracking",
        "Payment Integration",
        "Restaurant Management",
        "User Reviews",
        "Push Notifications",
      ],
      client: "FoodieExpress",
      duration: "5 months",
      status: "Live",
      color: "from-orange-500 to-red-500",
      gradient: "bg-gradient-to-br from-orange-500 to-red-500",
    },
    {
      id: "learning-platform",
      title: "Online Learning Platform",
      category: "web",
      description:
        "An interactive e-learning platform with video streaming, quizzes, progress tracking, and certificate generation.",
      image: "🎓",
      link: "/portfolio/learning-platform",
      technologies: ["React", "Node.js", "PostgreSQL", "AWS S3", "WebRTC"],
      features: [
        "Video Streaming",
        "Interactive Quizzes",
        "Progress Tracking",
        "Certificates",
        "Live Classes",
      ],
      client: "EduTech Academy",
      duration: "6 months",
      status: "Live",
      color: "from-indigo-500 to-blue-500",
      gradient: "bg-gradient-to-br from-indigo-500 to-blue-500",
    },
    {
      id: "banking-app",
      title: "Digital Banking App",
      category: "mobile",
      description:
        "A secure mobile banking application with advanced security features, transaction management, and financial analytics.",
      image: "🏦",
      link: "/portfolio/banking-app",
      technologies: [
        "React Native",
        "Node.js",
        "PostgreSQL",
        "JWT",
        "Biometric Auth",
      ],
      features: [
        "Secure Transactions",
        "Biometric Login",
        "Transaction History",
        "Bill Payments",
        "Financial Analytics",
      ],
      client: "SecureBank",
      duration: "8 months",
      status: "Live",
      color: "from-gray-500 to-slate-500",
      gradient: "bg-gradient-to-br from-gray-500 to-slate-500",
    },
    {
      id: "real-estate",
      title: "Real Estate Portal",
      category: "web",
      description:
        "A comprehensive real estate platform with property listings, virtual tours, and agent management system.",
      image: "🏠",
      link: "/portfolio/real-estate",
      technologies: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Cloudinary",
      ],
      features: [
        "Property Listings",
        "Virtual Tours",
        "Agent Management",
        "Search Filters",
        "Lead Generation",
      ],
      client: "PropertyPro",
      duration: "4 months",
      status: "Live",
      color: "from-teal-500 to-cyan-500",
      gradient: "bg-gradient-to-br from-teal-500 to-cyan-500",
    },
    {
      id: "fitness-tracker",
      title: "Fitness Tracking App",
      category: "mobile",
      description:
        "A comprehensive fitness app with workout tracking, nutrition logging, and social features.",
      image: "💪",
      link: "/portfolio/fitness-tracker",
      technologies: [
        "Flutter",
        "Firebase",
        "HealthKit",
        "Google Fit",
        "Node.js",
      ],
      features: [
        "Workout Tracking",
        "Nutrition Logging",
        "Social Features",
        "Progress Charts",
        "Wearable Integration",
      ],
      client: "FitLife",
      duration: "3 months",
      status: "Live",
      color: "from-red-500 to-pink-500",
      gradient: "bg-gradient-to-br from-red-500 to-pink-500",
    },
    {
      id: "crm-system",
      title: "CRM Management System",
      category: "web",
      description:
        "A comprehensive customer relationship management system with lead tracking, sales pipeline, and analytics.",
      image: "📊",
      link: "/portfolio/crm-system",
      technologies: ["React", "Node.js", "MongoDB", "Socket.io", "Chart.js"],
      features: [
        "Lead Management",
        "Sales Pipeline",
        "Analytics Dashboard",
        "Email Integration",
        "Task Management",
      ],
      client: "SalesPro Inc",
      duration: "5 months",
      status: "Live",
      color: "from-yellow-500 to-orange-500",
      gradient: "bg-gradient-to-br from-yellow-500 to-orange-500",
    },
    {
      id: "restaurant-management",
      title: "Restaurant Management System",
      category: "web",
      description:
        "A complete restaurant management solution with table booking, menu management, and order processing.",
      image: "🍽️",
      link: "/portfolio/restaurant-management",
      technologies: ["Vue.js", "Laravel", "MySQL", "WebSocket", "Stripe"],
      features: [
        "Table Booking",
        "Menu Management",
        "Order Processing",
        "Payment Integration",
        "Kitchen Display",
      ],
      client: "TasteBuds Restaurant",
      duration: "3 months",
      status: "Live",
      color: "from-pink-500 to-rose-500",
      gradient: "bg-gradient-to-br from-pink-500 to-rose-500",
    },
    {
      id: "logistics-app",
      title: "Logistics Management App",
      category: "mobile",
      description:
        "A comprehensive logistics solution for tracking shipments, managing routes, and optimizing delivery operations.",
      image: "🚚",
      link: "/portfolio/logistics-app",
      technologies: [
        "React Native",
        "Node.js",
        "PostgreSQL",
        "Google Maps",
        "Push Notifications",
      ],
      features: [
        "Shipment Tracking",
        "Route Optimization",
        "Driver Management",
        "Real-time Updates",
        "Analytics",
      ],
      client: "QuickLogistics",
      duration: "6 months",
      status: "Live",
      color: "from-blue-600 to-indigo-600",
      gradient: "bg-gradient-to-br from-blue-600 to-indigo-600",
    },
    {
      id: "social-media",
      title: "Social Media Platform",
      category: "web",
      description:
        "A modern social media platform with real-time messaging, content sharing, and community features.",
      image: "👥",
      link: "/portfolio/social-media",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB", "AWS"],
      features: [
        "Real-time Messaging",
        "Content Sharing",
        "Community Features",
        "Live Streaming",
        "Moderation Tools",
      ],
      client: "ConnectHub",
      duration: "7 months",
      status: "Live",
      color: "from-purple-600 to-pink-600",
      gradient: "bg-gradient-to-br from-purple-600 to-pink-600",
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Filter through our diverse portfolio to see projects that match
              your interests.
            </p>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                    activeFilter === category.id
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                      : "bg-white text-gray-700 border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600"
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                id={project.id}
                ref={(el) => {
                  sectionRefs.current[project.id] = el;
                }}
                className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 transform ${
                  visibleSections.has(project.id)
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-10 scale-95"
                } hover:scale-105`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Project Image */}
                <div
                  className={`h-48 ${project.gradient} flex items-center justify-center text-6xl`}
                >
                  {project.image}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`px-3 py-1 bg-gradient-to-r ${project.color} text-white rounded-full text-sm font-semibold`}
                    >
                      {project.status}
                    </span>
                    <span className="text-sm text-gray-500">
                      {project.duration}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Client Info */}
                  <div className="text-sm text-gray-500 mb-4">
                    <span className="font-semibold">Client:</span>{" "}
                    {project.client}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Link href={project.link}>
                      <button
                        className={`flex-1 bg-gradient-to-r ${project.color} text-white py-2 px-4 rounded-lg font-semibold text-sm hover:shadow-lg transition-all duration-300`}
                      >
                        View Details
                      </button>
                    </Link>
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
