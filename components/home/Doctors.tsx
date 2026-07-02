"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Link from "next/link";

const DOCTORS = [
  { name: "Dr. Aanya Sharma", spec: "Senior Cardiologist", exp: "18 yrs" },
  { name: "Dr. Rohan Mehta", spec: "Neurosurgeon", exp: "15 yrs" },
  { name: "Dr. Kavita Singh", spec: "Oncologist", exp: "20 yrs" },
  { name: "Dr. Arjun Verma", spec: "Orthopedic Surgeon", exp: "12 yrs" },
];

export default function Doctors() {
  return (
    <section className="section-pad">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Meet Our Experts</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Doctors You Can Trust
            </h2>
          </div>
          <Link href="/doctors" className="btn-outline">
            View All Doctors
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.map((doc, i) => (
            <motion.div
              key={doc.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="overflow-hidden rounded-xl2 border border-gray-100 shadow-sm transition hover:shadow-lg"
            >
              <div className="h-56 bg-gradient-to-br from-primary-100 to-primary-300" />
              <div className="p-5">
                <h3 className="font-heading text-lg font-semibold">
                  {doc.name}
                </h3>
                <p className="text-sm text-primary-700">{doc.spec}</p>
                <div className="mt-2 flex items-center justify-between text-xs text-ink-900/60">
                  <span>{doc.exp} Experience</span>
                  <span className="flex items-center gap-1 text-gold-600">
                    <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
                    4.9
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
