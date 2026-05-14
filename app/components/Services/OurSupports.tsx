import React from "react";
import { motion } from "framer-motion";

// OurSupports.tsx with animations (Next.js + TypeScript + Tailwind CSS)

type SupportItem = {
  id: number;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
};

const supports: SupportItem[] = [
  { id: 1, title: "All kinds of WordPress websites", icon: "🟦" },
  { id: 2, title: "All kinds of PHP websites", icon: "💠" },
  { id: 3, title: "All kinds of Laravel websites", icon: "⚙️" },
  { id: 4, title: "Custom software development", icon: "🛠️" },
  { id: 5, title: "Shop management software (POS)", icon: "🏬" },
  { id: 6, title: "Ready-made POS software", icon: "📦" },
  { id: 7, title: "Delivery management software", icon: "🚚" },
  { id: 8, title: "E-commerce automation software", icon: "🛒" },
  { id: 9, title: "Accounting software", icon: "📑" },
  { id: 10, title: "Sales & inventory software", icon: "📦" },
  { id: 11, title: "Invoice software", icon: "🧾" },
  { id: 12, title: "LMS / Learning Management Software", icon: "🎓" },
  { id: 13, title: "Gym / Fitness Management Software", icon: "💪" },
  { id: 14, title: "Customized software (additional)", icon: "🔧" },
  { id: 15, title: "Facebook Ad Account setup & support", icon: "📣" },
  { id: 16, title: "Complete digital marketing support", icon: "🌐" },
];

export default function OurSupports() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-8"
      >
        <h2 className="text-3xl font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          What We Services
        </h2>
        <p className="text-sm text-gray-500 hidden sm:block">
          Premium technical & digital services
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {supports.map((s, index) => (
          <motion.article
            key={s.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="group relative flex flex-col gap-4 p-5 rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition bg-white backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-purple-100 text-2xl"
              >
                {s.icon}
              </motion.div>

              <div>
                <h3 className="text-base font-semibold text-gray-800">
                  {s.title}
                </h3>
              </div>
            </div>

            <p className="mt-auto text-xs text-gray-500">
              Fast • Secure • Scalable
            </p>

            <motion.div
              initial={{ opacity: 0, y: -5 }}
              whileHover={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute -right-3 -top-3 hidden group-hover:block"
            >
              <div className="px-2 py-1 rounded-full bg-indigo-600 text-white text-xs shadow-md">
                Popular
              </div>
            </motion.div>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-10 text-center"
      ></motion.div>
    </section>
  );
}
