"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Priya R.",
    text: "The cardiac care team at JNU Hospital was exceptional — attentive, skilled, and reassuring throughout my father's treatment.",
  },
  {
    name: "Manish K.",
    text: "From diagnosis to recovery, every step felt organised and humane. Truly grateful to the orthopedic team.",
  },
  {
    name: "Sara D.",
    text: "As an international patient, the coordination and language support made my treatment journey stress-free.",
  },
];

export default function TestimonialsCTA() {
  return (
    <>
      <section className="section-pad bg-ink-900 text-white">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow text-gold-400">Patient Stories</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Real Stories, Real Recoveries
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl2 border border-white/10 bg-white/5 p-6"
              >
                <Quote className="h-6 w-6 text-gold-400" />
                <p className="mt-3 text-sm text-white/80">{t.text}</p>
                <p className="mt-4 text-sm font-semibold text-gold-300">
                  — {t.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-600 py-14 text-white">
        <div className="container-x flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <h3 className="text-2xl font-bold sm:text-3xl">
            Need expert medical advice? We&apos;re here for you.
          </h3>
          <Link
            href="/book-appointment"
            className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary-700 shadow hover:bg-gray-100"
          >
            Book an Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
