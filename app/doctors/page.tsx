"use client";

import { useState } from "react";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { DOCTORS, DEPARTMENTS } from "@/lib/data";
import { Star, Clock, Languages, CalendarCheck, Search } from "lucide-react";

export default function DoctorsPage() {
  const [dept, setDept] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = DOCTORS.filter((d) => {
    const matchDept = dept === "all" || d.department === dept;
    const matchQuery =
      query === "" ||
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.spec.toLowerCase().includes(query.toLowerCase());
    return matchDept && matchQuery;
  });

  return (
    <>
      <PageBanner
        eyebrow="Our Specialists"
        title="Meet Our Expert Doctors"
        description="150+ board-certified specialists across 40+ departments — dedicated to delivering the highest standard of care."
      />

      {/* Search + Filters */}
      <section className="border-b border-gray-100 bg-white py-8 sticky top-20 z-30">
        <div className="container-x flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/40" />
            <input
              type="text"
              placeholder="Search doctor name or speciality..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-full border border-gray-200 py-2.5 pl-9 pr-4 text-sm focus:border-primary-500 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setDept("all")}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${dept === "all" ? "bg-primary-600 text-white" : "bg-gray-100 text-ink-900/70 hover:bg-gray-200"}`}
            >
              All
            </button>
            {DEPARTMENTS.map((d) => (
              <button
                key={d.slug}
                onClick={() => setDept(d.slug)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${dept === d.slug ? "bg-primary-600 text-white" : "bg-gray-100 text-ink-900/70 hover:bg-gray-200"}`}
              >
                {d.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <p className="mb-6 text-sm text-ink-900/50">{filtered.length} doctor{filtered.length !== 1 ? "s" : ""} found</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((doc) => (
              <Link
                key={doc.slug}
                href={`/doctors/${doc.slug}`}
                className="group overflow-hidden rounded-xl2 border border-gray-100 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 bg-gradient-to-br from-primary-100 to-primary-300">
                  <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary-700">
                    {doc.exp} Exp.
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-semibold group-hover:text-primary-700 transition">{doc.name}</h3>
                  <p className="text-sm text-primary-600">{doc.spec}</p>
                  <div className="mt-3 space-y-1.5 text-xs text-ink-900/60">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" /> {doc.timings}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Languages className="h-3.5 w-3.5" /> {doc.languages.join(", ")}
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-xs text-gold-600">
                      <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" /> 4.9
                    </span>
                    <span className="text-xs font-semibold text-primary-700 group-hover:underline">View Profile →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center text-ink-900/50">
              No doctors found. Try a different search or department filter.
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-50/60 py-14">
        <div className="container-x text-center">
          <h3 className="text-2xl font-bold">Not sure which specialist to see?</h3>
          <p className="mt-2 text-ink-900/60">Call our helpline and our team will guide you to the right doctor.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a href="tel:+911412345678" className="btn-primary">Call +91 141 234 5678</a>
            <Link href="/book-appointment" className="btn-outline">Book Appointment Online</Link>
          </div>
        </div>
      </section>
    </>
  );
}
