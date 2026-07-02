"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CalendarCheck, ShieldCheck, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-900 text-white">
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-poster.jpg"
          className="h-full w-full object-cover opacity-40"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/70 to-ink-900/30" />
      </div>

      <div className="container-x relative z-10 flex min-h-[90vh] flex-col justify-center py-24">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="eyebrow text-gold-400"
        >
          Jaipur&apos;s Trusted Multi-Speciality Hospital
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
        >
          Compassionate Care, Advanced Medicine
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-5 max-w-xl text-white/80"
        >
          World-class specialists, cutting-edge technology and patient-first
          care — all under one roof at JNU Hospital, Jaipur.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <Link href="/book-appointment" className="btn-primary">
            <CalendarCheck className="h-4 w-4" /> Book Appointment
          </Link>
          <Link href="/departments" className="btn-outline border-white text-white hover:bg-white/10">
            Explore Departments
          </Link>
        </motion.div>

        <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-6">
          {[
            [ShieldCheck, "NABH Accredited"],
            [Clock, "24/7 Emergency"],
            [CalendarCheck, "Same-day Appointments"],
          ].map(([Icon, label]: any) => (
            <div key={label} className="flex flex-col items-start gap-2">
              <Icon className="h-6 w-6 text-primary-300" />
              <span className="text-xs text-white/70">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
