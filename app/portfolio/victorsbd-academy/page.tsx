"use client";

import React, { useState } from "react";

export default function VictorsbdAcademyPage() {
  const [isVisible] = useState(true);

  const features = [
    {
      icon: "📚",
      title: "Course Management System",
      items: [
        "Dynamic course creation with unlimited syllabus items",
        "Video integration (YouTube & other platforms)",
        "Course features & benefits display",
        "Enrollment tracking & management",
        "PDF resource management with Cloudinary/AWS S3",
      ],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: "🎯",
      title: "MCQ Exam System (OMR-Style)",
      items: [
        "Timed online examinations",
        "Real-time score calculation",
        "Detailed analytics & performance tracking",
        "Free & paid exam options",
        "Organization-based exam grouping",
        "Question explanations & answer review",
      ],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: "👥",
      title: "User Management",
      items: [
        "Role-based access (Admin/Student)",
        "Manual & automatic enrollment",
        "Payment history tracking",
        "User analytics dashboard",
        "Bulk enrollment capabilities",
      ],
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: "💳",
      title: "Payment Integration",
      items: [
        "SSLCommerz payment gateway",
        "Coupon/discount system",
        "Manual payment options",
        "Invoice generation",
        "Payment status tracking",
      ],
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: "📱",
      title: "WhatsApp Integration",
      items: [
        "Floating WhatsApp button",
        "Admin-configurable contact number",
        "Direct customer support channel",
        "Pre-filled inquiry messages",
      ],
      gradient: "from-green-400 to-green-600",
    },
    {
      icon: "🎨",
      title: "Dynamic Popup System",
      items: [
        "Admin-controlled popups",
        "Image-based announcements",
        "Clickable links & CTAs",
        "Session-based display control",
      ],
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      icon: "📊",
      title: "Analytics Dashboard",
      items: [
        "Revenue analytics with monthly breakdowns",
        "Course performance metrics",
        "User engagement statistics",
        "Payment success rates",
        "Top-performing courses",
      ],
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: "📖",
      title: "Additional Features",
      items: [
        "Book store with cart & checkout",
        "Blog system for content marketing",
        "Live classes via Zoom integration",
        "Notice & circular management",
        "Testimonials section",
        "Search functionality",
      ],
      gradient: "from-pink-500 to-rose-500",
    },
  ];

  const techStack = [
    {
      category: "Frontend",
      items: [
        "Next.js 15",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Ant Design",
      ],
    },
    { category: "Backend", items: ["Next.js API Routes", "Node.js"] },
    { category: "Database", items: ["MongoDB", "Mongoose"] },
    { category: "Storage", items: ["AWS S3", "Cloudinary"] },
    { category: "Payment", items: ["SSLCommerz"] },
    { category: "Authentication", items: ["JWT-based auth"] },
  ];

  const userFlows = [
    {
      role: "👨‍💼 Admin",
      flow: [
        "Create courses with rich content (videos, syllabus, features)",
        "Build MCQ exams with questions, options, and explanations",
        "Manage student enrollments manually or automatically",
        "Track payments, revenue, and analytics",
        "Configure WhatsApp support & popup announcements",
        "Generate coupons for discounts",
      ],
    },
    {
      role: "👨‍🎓 Student",
      flow: [
        "Browse courses and enroll (free/paid)",
        "Access course materials, videos, and PDFs",
        "Take practice exams with real-time feedback",
        "View detailed performance analytics",
        "Purchase books from the integrated store",
        "Join live classes via Zoom",
        "Contact support via WhatsApp",
      ],
    },
  ];

  const impacts = [
    "✅ Streamlined course delivery",
    "✅ Automated exam management",
    "✅ Real-time analytics & insights",
    "✅ Enhanced student engagement",
    "✅ Simplified payment processing",
    "✅ Improved customer support",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Animated Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
            <div
              className="absolute -bottom-20 -left-20 w-96 h-96 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full opacity-20 blur-3xl animate-pulse"
              style={{ animationDelay: "2s" }}
            ></div>
          </div>

          <div
            className={`relative z-10 transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="text-center mb-12">
              <div className="inline-block mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 text-white px-6 py-2 rounded-full text-sm font-semibold animate-pulse">
                  🚀 Featured Project
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 animate-[fadeIn_1s_ease-in-out_0.2s_both]">
                Victorsbd Academy
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 animate-[fadeIn_1s_ease-in-out_0.4s_both]">
                A Complete Educational Platform That Revolutionizes How
                Institutions Deliver Courses
              </p>
              <div className="flex flex-wrap justify-center gap-4 animate-[fadeIn_1s_ease-in-out_0.6s_both]">
                <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105">
                  View Live Demo
                </button>
                <button className="px-8 py-3 bg-white/10 border border-white/20 text-white rounded-lg font-semibold hover:bg-white/20 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm">
                  View Repository
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ✨ Key Features
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Comprehensive features designed for modern educational delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-all duration-500 hover:shadow-2xl overflow-hidden animate-[fadeIn_0.8s_ease-out_${
                  index * 0.1
                }s_both]`}
                style={{
                  animation: `fadeIn 0.8s ease-out ${index * 0.1}s both`,
                }}
              >
                {/* Gradient Background on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                ></div>

                <div className="relative z-10">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300">
                    {feature.title}
                  </h3>
                  <ul className="space-y-2">
                    {feature.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-gray-400 flex items-start gap-2"
                      >
                        <span className="text-purple-400 mt-1">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-500/5 to-purple-500/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              🛠️ Tech Stack
            </h2>
            <p className="text-gray-400 text-lg">
              Modern technologies powering the platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {techStack.map((stack, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 border border-slate-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 animate-[slideUp_0.6s_ease-out_${index * 0.1}s_both]"
                style={{
                  animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-6">
                  {stack.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {stack.items.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-slate-700/50 text-gray-300 rounded-lg text-sm hover:bg-slate-600 transition-colors duration-300 border border-slate-600/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              💡 How It Works
            </h2>
            <p className="text-gray-400 text-lg">
              Streamlined workflows for both admins and students
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {userFlows.map((userFlow, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 border border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
              >
                <h3 className="text-2xl font-bold text-white mb-8">
                  {userFlow.role}
                </h3>
                <div className="space-y-4">
                  {userFlow.flow.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-4 group">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform duration-300">
                        {idx + 1}
                      </div>
                      <p className="text-gray-300 pt-1 group-hover:text-white transition-colors duration-300">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real-World Example Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-500/5 to-pink-500/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              🎯 Real-World Example
            </h2>
            <p className="text-gray-400 text-lg">
              A student&apos;s journey preparing for competitive exams
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                step: "Discovery",
                desc: "Student visits the platform and sees free practice exams",
                icon: "🔍",
              },
              {
                step: "Search",
                desc: "Uses the search feature to find relevant exams by organization",
                icon: "🔎",
              },
              {
                step: "Practice",
                desc: "Takes multiple free exams with instant results",
                icon: "✏️",
              },
              {
                step: "Enrollment",
                desc: "Enrolls in a paid course after seeing the syllabus",
                icon: "📝",
              },
              {
                step: "Payment",
                desc: "Uses a coupon code to get 20% discount",
                icon: "💳",
              },
              {
                step: "Learning",
                desc: "Accesses course videos, PDFs, and materials",
                icon: "📚",
              },
              {
                step: "Assessment",
                desc: "Takes course exams with detailed analytics",
                icon: "📊",
              },
              {
                step: "Support",
                desc: "Contacts admin via WhatsApp for questions",
                icon: "💬",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-lg p-6 border border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 hover:translate-x-2"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {item.step}
                    </h3>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              📈 Impact
            </h2>
            <p className="text-gray-400 text-lg">
              Transform educational delivery with measurable results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {impacts.map((impact, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 border border-slate-700 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/20 hover:scale-105 transform"
              >
                <p className="text-xl font-semibold text-white">{impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Roadmap Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-500/5 to-purple-500/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              🔗 What&apos;s Next
            </h2>
            <p className="text-gray-400 text-lg">
              Exciting features coming soon
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: "📱",
                title: "Mobile App Development",
                desc: "Native iOS & Android applications",
              },
              {
                icon: "🤖",
                title: "AI-Powered Recommendations",
                desc: "Smart course suggestions for learners",
              },
              {
                icon: "📊",
                title: "Advanced Analytics",
                desc: "Deeper insights and reporting capabilities",
              },
              {
                icon: "🌐",
                title: "Multi-Language Support",
                desc: "Reach a global audience",
              },
              {
                icon: "🎮",
                title: "Gamification Features",
                desc: "Badges, leaderboards, and rewards",
              },
              {
                icon: "⚡",
                title: "Performance Optimization",
                desc: "Lightning-fast load times",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-12 text-center relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
              <div
                className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"
                style={{ animationDelay: "2s" }}
              ></div>
            </div>

            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white mb-6">
                Ready to Experience VictorsBD Academy?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Transform your educational institution with our comprehensive
                learning management system.
              </p>
              <button className="px-10 py-4 bg-white text-purple-600 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 transform hover:scale-110">
                Get Started Today
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Add CSS animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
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

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
