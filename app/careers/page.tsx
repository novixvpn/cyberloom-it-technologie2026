"use client";

import React, { useEffect, useRef } from "react";

const jobs = [
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    location: "Remote",
    type: "Full-time",
    summary:
      "We are looking for an experienced React developer with a passion for beautiful UI and modern web technologies.",
    responsibilities: [
      "Build responsive interfaces using React and Tailwind CSS",
      "Collaborate with designers and backend engineers",
      "Write tests and maintainable code",
    ],
    requirements: [
      "3+ years React experience",
      "Strong TypeScript skills",
      "Familiar with Next.js",
    ],
    benefits: ["Flexible remote work", "Competitive salary", "Health benefits"],
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    location: "Remote",
    type: "Contract",
    summary:
      "Create intuitive, accessible and beautiful user experiences for web and mobile.",
    responsibilities: [
      "Run user research and testing",
      "Produce wireframes and high-fidelity prototypes",
      "Define design systems and components",
    ],
    requirements: [
      "Portfolio of product design",
      "Figma expertise",
      "Strong visual design skills",
    ],
    benefits: ["Portfolio-worthy projects", "Flexible hours"],
  },
];

export default function CareersPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    el.querySelectorAll(".reveal").forEach((node) => obs.observe(node));
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8"
    >
      {/* Hero */}
      <header className="max-w-5xl mx-auto text-center mb-12">
        <div className="inline-block px-6 py-3 rounded-full bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold mb-4 animate-bounce-slow">
          We&apos;re hiring
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4 reveal opacity-0 transform translate-y-6 transition-all duration-700">
          Careers at CyberLoom
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto reveal opacity-0 transform translate-y-6 transition-all duration-700 delay-100">
          Join our dynamic team and help shape the future of digital solutions.
          We value craft, curiosity, and collaboration.
        </p>
      </header>

      {/* Job List */}
      <main className="max-w-5xl mx-auto grid gap-6">
        {jobs.map((job) => (
          <article
            key={job.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 reveal opacity-0 transform translate-y-6 transition-all duration-700 hover:shadow-xl"
          >
            <div className="p-6 sm:p-8 flex items-start gap-6">
              <div className="w-12 h-12 rounded-lg bg-linear-to-r from-blue-50 to-purple-50 flex items-center justify-center text-2xl font-bold text-blue-600">
                {job.title
                  .split(" ")
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join("")}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {job.title}
                    </h3>
                    <div className="text-sm text-gray-500">
                      {job.location} • {job.type}
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-3">
                    <a
                      href={`mailto:info@cyberloomittechnologies.com?subject=Application%20for%20${encodeURIComponent(
                        job.title
                      )}`}
                      className="inline-flex items-center gap-2 bg-linear-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-95 transform hover:-translate-y-0.5 transition"
                    >
                      Apply
                    </a>
                  </div>
                </div>

                <p className="mt-4 text-gray-700">{job.summary}</p>

                <details
                  className="mt-4 group"
                  data-testid={`details-${job.id}`}
                >
                  <summary className="cursor-pointer list-none text-sm font-medium text-blue-700 group-open:text-blue-900">
                    View details
                  </summary>
                  <div className="mt-4 prose prose-sm max-w-none text-gray-700">
                    <h4 className="text-sm font-semibold">Responsibilities</h4>
                    <ul className="list-disc ml-5">
                      {job.responsibilities.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>

                    <h4 className="text-sm font-semibold mt-3">Requirements</h4>
                    <ul className="list-disc ml-5">
                      {job.requirements.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>

                    {job.benefits?.length > 0 && (
                      <>
                        <h4 className="text-sm font-semibold mt-3">Benefits</h4>
                        <ul className="list-disc ml-5">
                          {job.benefits.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </>
                    )}

                    <div className="mt-4">
                      <a
                        href={`mailto:info@cyberloomittechnologies.com?subject=Application%20for%20${encodeURIComponent(
                          job.title
                        )}`}
                        className="inline-block bg-linear-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-md text-sm font-semibold"
                      >
                        Apply for this role
                      </a>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          </article>
        ))}

        {/* How to Apply / CTA */}
        <aside className="bg-linear-to-r mt-5 from-blue-50 to-purple-50 rounded-2xl p-6 sm:p-8 text-center shadow-sm">
          <h3 className="text-lg font-semibold mb-2">How to apply</h3>
          <p className="text-gray-700 mb-4">
            Email your resume and portfolio to{" "}
            <a
              className="text-blue-600 underline"
              href="mailto:info@cyberloomittechnologies.com"
            >
              info@cyberloomittechnologies.com
            </a>
            . Include the role in the subject line.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-blue-600 px-5 py-3 rounded-md font-semibold shadow-sm hover:shadow-md transition"
          >
            Contact Us
          </a>
        </aside>
      </main>

      <style>{`
        details > summary { list-style: none; }
        details > summary::-webkit-details-marker { display: none; }
        details .prose { opacity: 0; transform: translateY(-6px); transition: all 260ms ease; }
        details[open] .prose { opacity: 1; transform: translateY(0); }
        .animate-bounce-slow { animation: bounce 3s infinite; }
        .reveal { will-change: transform, opacity; }
        .reveal.visible { opacity: 1 !important; transform: none !important; }
        @keyframes bounce { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-6px) }}
      `}</style>
    </div>
  );
}
