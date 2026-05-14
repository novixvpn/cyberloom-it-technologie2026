"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  Globe,
  ServerCog,
  Check,
  Menu,
  Maximize2,
  Database,
  ZapOff,
} from "lucide-react";

export default function VpnLandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#07121b] via-[#071b24] to-[#041017] text-slate-100">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* NAV */}

        {/* HERO */}
        <section className="mt-8 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-extrabold leading-tight"
            >
              Enterprise-grade VPN with a bold, neon edge — <br />
              secure, fast, and privacy-first.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="text-slate-300 max-w-xl"
            >
              We design and deploy custom VPN platforms using top protocols,
              optimized for speed and hardened for modern threat landscapes.
              From mobile apps to server clusters and admin dashboards — we
              deliver production-ready solutions that scale.
            </motion.p>

            <div className="flex items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.03 }}
                className="inline-block bg-gradient-to-r from-[#00ffd5] to-[#7b61ff] text-black font-semibold px-6 py-3 rounded-lg shadow-lg"
                href="#contact"
              >
                Start a Project
              </motion.a>

              <a
                className="inline-flex items-center gap-2 text-slate-300 px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 transition"
                href="#features"
              >
                <ShieldCheck className="w-4 h-4 text-[#00ffd5]" />
                Explore Features
              </a>
            </div>

            <div className="mt-6 flex gap-4 flex-wrap">
              <Badge label="WireGuard" />
              <Badge label="OpenVPN" />
              <Badge label="IKEv2" />
              <Badge label="Multi-Platform" />
              <Badge label="Zero-Trust Ready" />
            </div>
          </div>

          <div className="relative">
            {/* Background glow */}
            <div className="absolute -inset-6 blur-3xl opacity-30 bg-gradient-to-tr from-[#00ffd5] to-[#7b61ff] rounded-2xl"></div>

            {/* Illustration: using uploaded file path — replace with /public image if needed */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 p-8 rounded-xl"
            >
              <img
                // local uploaded image path (developer-provided). You can move file to public/ and use '/filename.png'
                src="/mnt/data/671201fa-1c20-4576-966e-20481fed1c64.png"
                alt="VPN illustration"
                className="w-full rounded-xl shadow-2xl"
              />
            </motion.div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="mt-20">
          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard
              title="Hardened Security"
              desc="AES-256 encryption, strict no-logs architecture, kill switch, and automated leak protection."
              icon={<ShieldCheck className="w-6 h-6" />}
            />
            <FeatureCard
              title="Blazing Performance"
              desc="Optimized routing, WireGuard implementations, and multi-region server clusters for consistent low-latency."
              icon={<Zap className="w-6 h-6" />}
            />
            <FeatureCard
              title="Global Reach"
              desc="Deploy servers in your preferred regions and provide users with low-latency access worldwide."
              icon={<Globe className="w-6 h-6" />}
            />
          </div>
        </section>

        {/* PROCESS */}
        <section className="mt-20 bg-[#05141a] p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-white mb-6">
            Our Development Process
          </h3>

          <div className="grid md:grid-cols-5 gap-6">
            <Step
              title="Plan"
              desc="Requirement mapping, threat analysis, and deployment strategy."
              index={1}
            />
            <Step
              title="Design"
              desc="Clean UX for apps and a lightweight admin console for operators."
              index={2}
            />
            <Step
              title="Build"
              desc="Protocol integration, client apps, and scalable server orchestration."
              index={3}
            />
            <Step
              title="Test"
              desc="Pen-tests, load tests, and automated regression checks."
              index={4}
            />
            <Step
              title="Ship"
              desc="Deployment, monitoring, and ongoing maintenance."
              index={5}
            />
          </div>
        </section>

        {/* PLATFORMS + PROTOCOLS */}
        <section className="mt-20 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h3 className="text-3xl font-bold">Platform Coverage</h3>
            <p className="text-slate-300">
              Native and cross-platform clients for mobile, desktop and TV. We
              ensure parity of features across devices: connection profiles,
              automatic reconnect, and intuitive on/off controls.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 max-w-md">
              {[
                "iOS",
                "Android",
                "Windows",
                "macOS",
                "Linux",
                "Android TV",
              ].map((p) => (
                <div
                  key={p}
                  className="flex items-center gap-3 bg-[#061b21] border border-slate-700 px-4 py-3 rounded-lg"
                >
                  <Check className="w-4 h-4 text-[#00ffd5]" />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-3xl font-bold">Protocols We Support</h3>
            <p className="text-slate-300">
              Pick the protocol combo that suits your use-case — low-latency,
              mobile-friendly, or enterprise-grade multi-hop routing.
            </p>

            <div className="mt-6 flex gap-3 flex-wrap">
              {["WireGuard", "OpenVPN", "IKEv2", "Shadowsocks", "Custom"].map(
                (p) => (
                  <div
                    key={p}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-[#0f362f] to-[#082034] border border-slate-700"
                  >
                    {p}
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* ADMIN PANEL */}
        <section className="mt-20 bg-[#071419] p-8 rounded-2xl">
          <div className="md:flex gap-8 items-center">
            <div className="flex-1">
              <h3 className="text-2xl font-bold">Admin Console & Ops</h3>
              <p className="text-slate-300 mt-3">
                Full dashboard for subscription management, analytics, server
                health, and live logs. Role-based access and audit trails keep
                your operations secure and transparent.
              </p>

              <ul className="mt-6 grid sm:grid-cols-2 gap-4">
                <li className="flex items-start gap-3">
                  <Database className="w-5 h-5 text-[#7b61ff]" />
                  <div>
                    <div className="font-medium">User & Subscriptions</div>
                    <div className="text-slate-400 text-sm">
                      Billing hooks, quotas, and plan control.
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <ServerCog className="w-5 h-5 text-[#00ffd5]" />
                  <div>
                    <div className="font-medium">Server Management</div>
                    <div className="text-slate-400 text-sm">
                      Scale nodes, monitor load, and autodeploy.
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Maximize2 className="w-5 h-5 text-[#ff7bd6]" />
                  <div>
                    <div className="font-medium">Visual Analytics</div>
                    <div className="text-slate-400 text-sm">
                      Traffic, latency, and security events dashboard.
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <ZapOff className="w-5 h-5 text-[#ffd166]" />
                  <div>
                    <div className="font-medium">Security Logs</div>
                    <div className="text-slate-400 text-sm">
                      Real-time alerts and automated responses.
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="w-80 h-48 bg-[#081a1c] rounded-xl border border-slate-700 flex items-center justify-center">
              <div className="text-center text-slate-400">
                Admin console preview
                <br />
                (mockup)
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section
          id="contact"
          className="mt-20 py-12 rounded-2xl bg-gradient-to-r from-[#061a1b] to-[#08141a] text-center"
        >
          <h3 className="text-2xl font-bold">
            Ready to build a secure VPN platform?
          </h3>
          <p className="text-slate-300 mt-3 max-w-2xl mx-auto">
            Book a free strategy call and we’ll map out an architecture tailored
            to your goals.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a
              className="inline-block bg-gradient-to-r from-[#00ffd5] to-[#7b61ff] text-black px-6 py-3 rounded-lg font-semibold shadow-lg"
              href="#book"
            >
              Book a Strategy Call
            </a>
            <a
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-700 text-slate-300"
              href="#quote"
            >
              Request a Quote
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-20 py-8 border-t border-slate-800 text-slate-400">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-6">
            <div>
              © {new Date().getFullYear()} CyberLoom — Built for privacy &
              performance.
            </div>
            <div className="flex gap-6">
              <a className="hover:text-white">Privacy</a>
              <a className="hover:text-white">Terms</a>
              <a className="hover:text-white">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}

/* -------------------------
   Helper sub-components
   ------------------------- */

function Badge({ label }: { label: string }) {
  return (
    <span className="px-3 py-1 rounded-full text-sm bg-[#071821] border border-slate-700 text-slate-200">
      {label}
    </span>
  );
}

function FeatureCard({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="p-6 rounded-xl bg-[#06181c] border border-slate-800"
    >
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-md bg-gradient-to-br from-[#00ffd5] to-[#7b61ff] text-black">
          {icon}
        </div>
        <div>
          <div className="font-semibold text-white">{title}</div>
          <div className="text-slate-400 mt-1">{desc}</div>
        </div>
      </div>
    </motion.div>
  );
}

function Step({
  title,
  desc,
  index,
}: {
  title: string;
  desc: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="p-4 rounded-lg bg-[#07151a] border border-slate-800 text-center"
    >
      <div className="mx-auto w-10 h-10 rounded-full bg-gradient-to-br from-[#00ffd5] to-[#7b61ff] text-black flex items-center justify-center font-bold mb-3">
        {index}
      </div>
      <div className="font-semibold text-white">{title}</div>
      <div className="text-slate-400 text-sm mt-2">{desc}</div>
    </motion.div>
  );
}
