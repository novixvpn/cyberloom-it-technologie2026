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

export default function CloudSolutionsPage() {
  const [visible, setVisible] = useState<Set<number>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = parseInt(entry.target.getAttribute("data-id") || "0");
          if (entry.isIntersecting && id) {
            setVisible((prev) => new Set([...prev, id]));
          }
        });
      },
      { threshold: 0.12 }
    );

    document
      .querySelectorAll("[data-card]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const keyFeatures: Feature[] = [
    {
      id: 1,
      icon: "☁️",
      title: "Cloud Migration",
      description:
        "Seamless migration of apps and data to the cloud with minimal downtime.",
    },
    {
      id: 2,
      icon: "🖥️",
      title: "Server Setup",
      description:
        "Hardened server setups with autoscaling and load balancing configurations.",
    },
    {
      id: 3,
      icon: "🗄️",
      title: "Database Management",
      description:
        "Managed database setups, backups, and tuning for reliability and performance.",
    },
    {
      id: 4,
      icon: "⚙️",
      title: "Auto-scaling",
      description:
        "Automatic scaling rules to handle traffic spikes while optimizing cost.",
    },
    {
      id: 5,
      icon: "🔒",
      title: "Security Implementation",
      description:
        "Network security, IAM, encryption, and compliance best practices.",
    },
    {
      id: 6,
      icon: "📡",
      title: "Monitoring & Backup",
      description:
        "End-to-end monitoring, alerting, and automated backup strategies.",
    },
  ];

  const technologies: Tech[] = [
    { name: "AWS", icon: "🟧" },
    { name: "Google Cloud", icon: "🔵" },
    { name: "Azure", icon: "🔷" },
    { name: "Docker", icon: "🐳" },
    { name: "Kubernetes", icon: "☸️" },
    { name: "Terraform", icon: "🌱" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-sky-50 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            Cloud Solutions
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Scalable cloud infrastructure and deployment solutions
          </p>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Key Features
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-indigo-600 to-sky-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {keyFeatures.map((f) => (
              <article
                key={f.id}
                data-card
                data-id={f.id}
                className={`relative bg-white rounded-xl p-6 shadow-lg overflow-hidden transition-all duration-500 transform ${
                  visible.has(f.id)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } group hover:shadow-2xl hover:-translate-y-1`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-sky-500 opacity-0 group-hover:opacity-6 transition-opacity duration-500 pointer-events-none"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-md flex items-center justify-center text-2xl mb-4 bg-gray-50 group-hover:bg-white transition-colors duration-300">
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
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Technologies
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-indigo-600 to-sky-500 mx-auto rounded-full"></div>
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
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-indigo-600 to-sky-500 rounded-2xl p-10 text-white shadow-lg">
          <h3 className="text-2xl font-bold mb-4">
            Ready to scale on the cloud?
          </h3>
          <p className="mb-6 text-sm sm:text-base">
            We design secure, scalable cloud platforms tailored to your business
            needs.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg hover:shadow-xl transition-all duration-300"
          >
            Contact Us
          </a>
        </div>
      </section>

      <style>{`\n        .opacity-6 { opacity: 0.06; }\n      `}</style>
    </div>
  );
}
