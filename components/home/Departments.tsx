"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  HeartPulse,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Microscope,
} from "lucide-react";

const DEPARTMENTS = [
  { icon: HeartPulse, name: "Cardiology", slug: "cardiology" },
  { icon: Brain, name: "Neurology", slug: "neurology" },
  { icon: Bone, name: "Orthopedics", slug: "orthopedics" },
  { icon: Baby, name: "Pediatrics", slug: "pediatrics" },
  { icon: Microscope, name: "Oncology", slug: "oncology" },
  { icon: Stethoscope, name: "Gastroenterology", slug: "gastroenterology" },
];

export default function Departments() {
  return (
    <section className="section-pad bg-primary-50/40">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Centres of Excellence</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Specialised Care Across Every Department
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3">
          {DEPARTMENTS.map((d, i) => (
            <motion.div
              key={d.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <Link
                href={`/departments/${d.slug}`}
                className="group flex h-full flex-col items-center gap-3 rounded-xl2 border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="rounded-full bg-primary-50 p-4 text-primary-600 transition group-hover:bg-primary-600 group-hover:text-white">
                  <d.icon className="h-7 w-7" />
                </div>
                <span className="font-semibold text-ink-900">{d.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
