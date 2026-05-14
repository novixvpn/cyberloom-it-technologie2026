"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const sponsors = [
  { name: "bKash", src: "/sponsors/bkash.png" },
  { name: "Unilever", src: "/sponsors/unilever.png" },
  { name: "Telenor", src: "/sponsors/telenor.png" },
  { name: "Oppo", src: "/sponsors/oppo.png" },
  { name: "Haier", src: "/sponsors/haier.png" },
  { name: "ATOM", src: "/sponsors/atom.png" },
  { name: "Ooredoo", src: "/sponsors/ooredoo.png" },
  { name: "Parts Cargo", src: "/sponsors/partscargo.png" },
  { name: "Camden Market", src: "/sponsors/camden.png" },
];

const Sponsor = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-12">
          Empowering <span className="text-orange-500">300+</span> Business
          Owner
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-6 items-center justify-items-center">
          {sponsors.map((sponsor, index) => (
            <motion.div
              key={sponsor.name}
              whileHover={{ scale: 1.1 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow duration-300 flex items-center justify-center"
            >
              <Image
                src={sponsor.src}
                alt={sponsor.name}
                width={100}
                height={50}
                className="object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sponsor;
