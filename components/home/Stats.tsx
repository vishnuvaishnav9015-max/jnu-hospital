"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "25+", label: "Years of Excellence" },
  { value: "150+", label: "Expert Doctors" },
  { value: "40+", label: "Specialities" },
  { value: "1M+", label: "Patients Treated" },
];

export default function Stats() {
  return (
    <section className="border-b border-gray-100 bg-white py-12">
      <div className="container-x grid grid-cols-2 gap-8 sm:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <div className="font-heading text-3xl font-bold text-primary-700 sm:text-4xl">
              {s.value}
            </div>
            <div className="mt-1 text-sm text-ink-900/60">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
