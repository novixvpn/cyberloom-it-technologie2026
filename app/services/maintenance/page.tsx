"use client";

import React, { useEffect, useState } from "react";

interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
}

interface Tech {
  name: string;
  icon: string;
}

export default function MaintenancePage() {
  const [visible, setVisible] = useState<Set<number>>(new Set());

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = parseInt(entry.target.getAttribute("data-id") || "0");
          if (entry.isIntersecting && id)
            setVisible((s) => new Set([...s, id]));
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll("[data-card]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const features: Feature[] = [
    {
      id: 1,
      icon: "🛰️",
      title: "24/7 Monitoring",
      description:
        "Always-on monitoring to detect issues before they impact users.",
    },
    {
      id: 2,
      icon: "🐛",
      title: "Bug Fixes",
      description:
        "Rapid identification and resolution of bugs to keep your app stable.",
    },
    {
      id: 3,
      icon: "🔁",
      title: "Security Updates",
      description:
        "Regular security patches and vulnerability management to protect data.",
    },
    {
      id: 4,
      icon: "⚡",
      title: "Performance Optimization",
      description:
        "Continuous tuning to improve speed, responsiveness and resource usage.",
    },
    {
      id: 5,
      icon: "✨",
      title: "Feature Enhancements",
      description:
        "Small-to-medium feature work to keep your product competitive.",
    },
    {
      id: 6,
      icon: "💬",
      title: "Technical Support",
      description:
        "Dedicated support channels to help your team and users when needed.",
    },
  ];

  const technologies: Tech[] = [
    { name: "Monitoring Tools", icon: "📊" },
    { name: "CI/CD", icon: "🔧" },
    { name: "Git", icon: "🌿" },
    { name: "Docker", icon: "🐳" },
    { name: "Kubernetes", icon: "☸️" },
    { name: "AWS", icon: "🟧" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-white to-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            Maintenance & Support
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Ongoing support and maintenance to keep your applications running
            smoothly
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Key Features
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-gray-600 to-slate-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <article
                key={f.id}
                data-card
                data-id={f.id}
                className={`relative bg-white rounded-xl p-6 shadow-lg transition-all duration-500 transform ${
                  visible.has(f.id)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } group hover:shadow-2xl hover:-translate-y-1`}
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-md flex items-center justify-center text-2xl mb-4 bg-gray-100 group-hover:bg-white transition-colors duration-300">
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-600">{f.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Technologies
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-gray-600 to-slate-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {technologies.map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-lg p-4 flex flex-col items-center justify-center text-center shadow transition-transform duration-300 hover:scale-105"
              >
                <div className="text-3xl mb-2">{t.icon}</div>
                <div className="text-sm font-semibold">{t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-gray-800 to-slate-700 rounded-2xl p-10 text-white shadow-lg">
          <h3 className="text-2xl font-bold mb-4">
            Keep your systems healthy and secure
          </h3>
          <p className="mb-6 text-sm sm:text-base">
            Continuous maintenance, rapid fixes, and proactive improvements so
            your team can focus on growth.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-gray-900 font-semibold px-6 py-3 rounded-lg hover:shadow-xl transition-all duration-300"
          >
            Contact Support
          </a>
        </div>
      </section>
    </div>
  );
}
