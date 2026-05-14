"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Server,
  Lock,
  Settings,
  Network,
  Beaker,
  LineChart,
  Lightbulb,
  Globe,
  Check,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const technologies = [
  "OpenVPN",
  "WireGuard",
  "IPSec",
  "IKEv2",
  "Docker",
  "Kubernetes",
  "AWS",
  "Azure",
  "GCP",
];

export default function VpnDevelopmentPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 px-6 py-16">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-blue-600">
          VPN Development Services
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We build secure, high-performance, and private VPN systems tailored to
          your business needs — ensuring encrypted communication, global access,
          and enterprise-grade protection.
        </p>
      </motion.div>

      {/* Services Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
        {[
          {
            title: "Custom VPN Server Setup",
            desc: "Build private VPN servers using modern protocols such as WireGuard, OpenVPN, and IPSec with complete security control.",
            icon: <Server className="w-12 h-12 text-blue-600" />,
          },
          {
            title: "Advanced Encryption Security",
            desc: "Implement AES-256 encryption, secure tunneling, IP masking, kill switches, and multi-layer authentication.",
            icon: <Lock className="w-12 h-12 text-blue-600" />,
          },
          {
            title: "Cloud-Based VPN Deployment",
            desc: "Deploy globally using AWS, Kubernetes, Docker, and automated scaling with 99.99% uptime.",
            icon: <Globe className="w-12 h-12 text-blue-600" />,
          },
          {
            title: "Corporate VPN Integration",
            desc: "Enterprise VPN for offices, remote workers, access management, and zero-trust security solutions.",
            icon: <Network className="w-12 h-12 text-blue-600" />,
          },
          {
            title: "VPN App Development",
            desc: "Cross-platform VPN apps for Windows, Android, iOS, and macOS with user authentication and real-time connection monitoring.",
            icon: <Settings className="w-12 h-12 text-blue-600" />,
          },
          {
            title: "Dedicated VPN Maintenance",
            desc: "Monitoring, optimization, security updates, threat detection, and 24/7 technical support.",
            icon: <Shield className="w-12 h-12 text-blue-600" />,
          },
        ].map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-8 border border-gray-200 rounded-2xl shadow-lg hover:shadow-blue-200 transition"
          >
            <div className="mb-4">{service.icon}</div>
            <h2 className="text-xl font-bold mb-2">{service.title}</h2>
            <p className="text-gray-600">{service.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto mb-20">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-10">
          Why Choose Our VPN Development?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            "Military-grade encryption & secure tunneling.",
            "DDoS protection and high-speed VPN servers.",
            "Custom dashboards for connection monitoring.",
            "Multi-device compatibility & cross-platform apps.",
            "DNS leak protection and IP rotation systems.",
            "Global server networks with optimized routing.",
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-gray-50 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-700 font-medium">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Technologies Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto text-center mb-20"
      >
        <h2 className="text-3xl font-bold mb-6 text-blue-600">
          Technologies We Use
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {technologies.map((tech, i) => (
            <motion.span
              key={i}
              whileHover={{ scale: 1.1 }}
              className="px-6 py-2 bg-gray-100 border border-gray-200 rounded-full text-gray-700"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </motion.div>

      <div className="bg-white py-20 px-6">
        {/* Title */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-4">
            How We Build VPN Solutions in 3 Clear Steps
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our VPN development process is designed to ensure security,
            efficiency, and high performance. Here’s a simple breakdown of how
            we turn your VPN concept into a complete and reliable solution.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {/* Step 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="mx-auto mb-6 w-20 h-20 bg-yellow-100 rounded-xl flex items-center justify-center">
              <Lightbulb className="w-10 h-10 text-yellow-500" />
            </div>
            <h3 className="text-xl font-bold mb-2">
              Discovery & Requirement Mapping
            </h3>
            <p className="text-gray-500 leading-relaxed">
              We begin by outlining your goals and technical needs. This
              includes identifying features, target users, security
              expectations, and performance objectives to build a clear
              development roadmap.
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <div className="mx-auto mb-6 w-20 h-20 bg-teal-100 rounded-xl flex items-center justify-center">
              <LineChart className="w-10 h-10 text-teal-500" />
            </div>
            <h3 className="text-xl font-bold mb-2">
              Design & System Structuring
            </h3>
            <p className="text-gray-500 leading-relaxed">
              Our team creates a user-friendly interface alongside a strong and
              scalable VPN infrastructure. We focus on smooth usability and a
              modern design while engineering a secure backend.
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="mx-auto mb-6 w-20 h-20 bg-pink-100 rounded-xl flex items-center justify-center">
              <Beaker className="w-10 h-10 text-pink-500" />
            </div>
            <h3 className="text-xl font-bold mb-2">
              Development, Testing & Launch
            </h3>
            <p className="text-gray-500 leading-relaxed">
              We build your VPN system using the latest technologies, then run
              multi-layer testing such as encryption checks, speed tests, and
              security audits before delivering a fully optimized final product.
            </p>
          </motion.div>
        </div>
      </div>

      {/* <VpnLandingPage /> */}

      <section className="w-full bg-white py-16 rounded-3xl shadow-sm">
        <div className="max-w-6xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 leading-snug">
              Build VPN apps that work seamlessly
              <br />
              across every major device & platform
            </h2>

            <p className="mt-5 text-gray-600 text-lg">
              We develop fully compatible VPN apps for Android, iOS, Windows,
              macOS, Linux, Smart TVs, and more — ensuring your users enjoy
              secure access from whichever device they prefer.
            </p>

            <p className="mt-4 text-gray-600">
              Each app is optimized for performance, stability, and encryption.
              From protocol integration to UI/UX design, we deliver a unified
              VPN experience across all platforms.
            </p>

            {/* Supported Platforms */}
            <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "iOS",
                "Android",
                "macOS",
                "Windows",
                "Linux",
                "Android TV",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-xl"
                >
                  <Check className="w-4 h-4 text-teal-600" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/contact"
                className="mt-8  bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-lg font-semibold transition-all"
              >
                Book a Free Strategy Call
              </Link>
            </div>
          </div>

          {/* RIGHT IMAGE / ART */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <Image
              src="/2cyber-image.png"
              alt="VPN Cross Platform"
              // className="w-[90%] max-w-[420px]"
              width={500}
              height={500}
            />
          </motion.div>
        </div>
      </section>

      <div className="w-full bg-white  py-20 px-4 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          // className="relative w-full max-w-5xl rounded-3xl p-12 text-center bg-gradient-to-r from-[#d3f3f1] to-[#c2f0dc] shadow-lg"
          className="relative w-full max-w-5xl rounded-3xl p-12 text-center bg-gradient-to-r from-[#160bad] to-[#3378c7] shadow-lg"
        >
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-snug">
            Build a High-Performance VPN App with a
            <span className="text-white"> Professional Developer</span>
          </h2>

          {/* Subheading */}
          <p className="mt-4 text-lg text-white max-w-2xl mx-auto">
            Get a secure, scalable, and fully customized VPN solution designed
            with modern protocols like WireGuard, IPSec, and OpenVPN.
          </p>

          {/* Button */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="/contact"
            className="mt-8 inline-block bg-red-600 text-white px-10 py-3 rounded-xl text-lg font-semibold shadow-md"
          >
            Contact Now
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}
