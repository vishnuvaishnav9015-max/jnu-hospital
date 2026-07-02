import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { HEALTH_PACKAGES } from "@/lib/data";
import { CheckCircle2, Phone, FlaskConical } from "lucide-react";

const FEATURES = [
  "Free doctor consultation included",
  "Digital reports within 24 hours",
  "Home sample collection available",
  "NABL-certified laboratory",
  "Fasting & non-fasting options",
  "EMI & insurance accepted",
];

const EXTRA_PACKAGES = [
  { name: "Diabetes Care Package", price: "₹2,499", tests: 18, highlights: ["HbA1c", "Fasting Glucose", "Kidney Function", "Cholesterol"] },
  { name: "Thyroid Wellness Package", price: "₹1,299", tests: 8, highlights: ["TSH", "T3", "T4", "Anti-TPO"] },
  { name: "Liver Function Package", price: "₹1,999", tests: 12, highlights: ["LFT", "GGT", "Hepatitis B & C", "Albumin"] },
  { name: "Bone Health Package", price: "₹2,199", tests: 10, highlights: ["Vitamin D", "Calcium", "Phosphorus", "Bone Density"] },
];

export default function HealthPackagesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Preventive Health"
        title="Health Checkup Packages"
        description="Comprehensive, affordable health screening packages for early detection, prevention and peace of mind."
      />

      {/* Features Bar */}
      <section className="border-b border-gray-100 bg-primary-50/40 py-8">
        <div className="container-x grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {FEATURES.map((f) => (
            <div key={f} className="flex items-start gap-2 text-xs text-ink-900/70">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary-600 mt-0.5" /> {f}
            </div>
          ))}
        </div>
      </section>

      {/* Main Packages */}
      <section className="section-pad">
        <div className="container-x">
          <div className="text-center mb-12">
            <span className="eyebrow">Popular Packages</span>
            <h2 className="mt-3 text-3xl font-bold">Choose Your Health Package</h2>
            <p className="mt-3 text-ink-900/60 max-w-xl mx-auto">All packages include a free doctor consultation and NABL-certified lab reports delivered digitally within 24 hours.</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HEALTH_PACKAGES.map((p, i) => (
              <div key={p.slug} className={`flex flex-col rounded-xl2 border p-6 shadow-sm transition hover:shadow-lg ${i === 1 ? "border-primary-500 ring-2 ring-primary-500/20" : "border-gray-100"}`}>
                {i === 1 && <div className="mb-3 w-fit rounded-full bg-primary-600 px-3 py-1 text-xs font-semibold text-white">Most Popular</div>}
                <h3 className="font-heading text-xl font-semibold">{p.name}</h3>
                <div className="mt-2 flex items-center gap-1 text-sm text-ink-900/60">
                  <FlaskConical className="h-4 w-4" /> {p.tests} tests included
                </div>
                <div className="mt-4 text-3xl font-bold text-primary-700">{p.price}</div>
                <ul className="mt-4 space-y-2 flex-1">
                  {["Free doctor consultation", "Digital report in 24 hrs", "Home sample collection", "NABL certified lab"].map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-ink-900/70">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary-600" /> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/book-appointment" className="btn-primary mt-6 w-full">Book This Package</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Condition-specific */}
      <section className="section-pad bg-gray-50">
        <div className="container-x">
          <div className="text-center mb-10">
            <span className="eyebrow">Condition-Specific</span>
            <h2 className="mt-3 text-3xl font-bold">Targeted Health Packages</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXTRA_PACKAGES.map((p) => (
              <div key={p.name} className="rounded-xl2 border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md transition">
                <h3 className="font-semibold">{p.name}</h3>
                <p className="mt-1 text-xs text-ink-900/50">{p.tests} tests</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.highlights.map((h) => (
                    <span key={h} className="rounded-full bg-primary-50 px-2.5 py-1 text-xs text-primary-700">{h}</span>
                  ))}
                </div>
                <div className="mt-4 text-2xl font-bold text-primary-700">{p.price}</div>
                <Link href="/book-appointment" className="btn-outline mt-4 w-full text-xs">Book Package</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 py-14 text-white">
        <div className="container-x flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-2xl font-bold">Not sure which package is right for you?</h3>
            <p className="mt-1 text-white/70">Call us and our health advisors will recommend the best package for your needs.</p>
          </div>
          <a href="tel:+911412345678" className="flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary-700 shadow hover:bg-gray-100 shrink-0">
            <Phone className="h-4 w-4" /> +91 141 234 5678
          </a>
        </div>
      </section>
    </>
  );
}
