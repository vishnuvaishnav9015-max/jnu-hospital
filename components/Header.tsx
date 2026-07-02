"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, PhoneCall, Stethoscope } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Departments",
    href: "/departments",
    mega: [
      "Cardiology",
      "Neurology",
      "Orthopedics",
      "Oncology",
      "Gastroenterology",
      "Pediatrics",
    ],
  },
  { label: "Doctors", href: "/doctors" },
  { label: "Treatments", href: "/treatments" },
  { label: "Health Packages", href: "/health-packages" },
  { label: "Patient Care", href: "/patient-care" },
  { label: "International Patients", href: "/international-patients" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur">
      <div className="container-x flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Stethoscope className="h-7 w-7 text-primary-600" />
          <span className="font-heading text-xl font-bold text-ink-900">
            JNU Hospital
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.mega && setMegaOpen(true)}
              onMouseLeave={() => item.mega && setMegaOpen(false)}
            >
              <Link
                href={item.href}
                className="text-sm font-medium text-ink-900/80 transition hover:text-primary-600"
              >
                {item.label}
              </Link>
              <AnimatePresence>
                {item.mega && megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute left-0 top-10 w-64 rounded-xl2 border border-gray-100 bg-white p-4 shadow-xl"
                  >
                    {item.mega.map((d) => (
                      <Link
                        key={d}
                        href={`/departments/${d.toLowerCase()}`}
                        className="block rounded-lg px-3 py-2 text-sm text-ink-900/80 hover:bg-primary-50 hover:text-primary-700"
                      >
                        {d}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            aria-label="Search"
            className="rounded-full p-2 text-ink-900/70 hover:bg-gray-100"
          >
            <Search className="h-5 w-5" />
          </button>
          <a
            href="tel:+911412345678"
            className="flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
          >
            <PhoneCall className="h-4 w-4" /> Emergency
          </a>
          <Link href="/book-appointment" className="btn-primary">
            Book Appointment
          </Link>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-gray-100 lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-ink-900/80 hover:bg-gray-50"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/book-appointment" className="btn-primary mt-2">
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
