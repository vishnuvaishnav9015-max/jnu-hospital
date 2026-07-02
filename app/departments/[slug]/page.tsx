import { notFound } from "next/navigation";
import Link from "next/link";
import { DEPARTMENTS, DOCTORS, TREATMENTS } from "@/lib/data";
import { CheckCircle2, CalendarCheck, Phone, ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return DEPARTMENTS.map((d) => ({ slug: d.slug }));
}

const FAQ = [
  { q: "Do I need a referral to see a specialist?", a: "No referral is needed. You can directly book an appointment with any of our specialists through the website, phone or walk-in." },
  { q: "What should I bring to my first appointment?", a: "Please bring any previous medical reports, prescriptions, insurance card and a valid ID. Arriving 15 minutes early helps with registration." },
  { q: "Is emergency care available in this department?", a: "Yes, our 24/7 emergency team is always available for urgent cases and will coordinate with department specialists immediately." },
];

export default function DepartmentDetailPage({ params }: { params: { slug: string } }) {
  const dept = DEPARTMENTS.find((d) => d.slug === params.slug);
  if (!dept) return notFound();

  const doctors = DOCTORS.filter((d) => d.department === dept.slug);
  const treatments = TREATMENTS.filter((t) => t.department === dept.slug);

  return (
    <>
      {/* Hero */}
      <section className="bg-ink-900 py-20 text-white">
        <div className="container-x text-center">
          <span className="eyebrow text-gold-400">Department</span>
          <h1 className="mt-3 text-3xl font-bold sm:text-5xl">{dept.name}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">{dept.summary}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/book-appointment" className="btn-primary">
              <CalendarCheck className="h-4 w-4" /> Book Appointment
            </Link>
            <a href="tel:+911412345678" className="btn-outline border-white text-white hover:bg-white/10">
              <Phone className="h-4 w-4" /> Call Us
            </a>
          </div>
        </div>
      </section>

      {/* Quick info bar */}
      <section className="border-b border-gray-100 bg-primary-50/40 py-6">
        <div className="container-x flex flex-wrap justify-center gap-8 text-center text-sm">
          <div><div className="font-bold text-primary-700">{doctors.length}+</div><div className="text-ink-900/60">Specialists</div></div>
          <div><div className="font-bold text-primary-700">{dept.treatments.length}+</div><div className="text-ink-900/60">Procedures</div></div>
          <div><div className="font-bold text-primary-700">24/7</div><div className="text-ink-900/60">Emergency Care</div></div>
          <div><div className="font-bold text-primary-700">NABH</div><div className="text-ink-900/60">Accredited</div></div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-12">

            {/* Overview */}
            <div>
              <h2 className="text-2xl font-bold">Department Overview</h2>
              <p className="mt-4 text-ink-900/70 leading-relaxed">{dept.overview}</p>
              <div className="mt-6 aspect-video rounded-xl2 bg-gradient-to-br from-primary-100 to-primary-300" />
            </div>

            {/* Conditions */}
            <div>
              <h2 className="text-2xl font-bold">Conditions We Treat</h2>
              <p className="mt-2 text-ink-900/60">Our specialists manage a wide range of conditions with precision and care.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {dept.diseases.map((d) => (
                  <div key={d} className="flex items-center gap-3 rounded-lg border border-gray-100 p-4 shadow-sm">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-primary-600" />
                    <span className="text-sm font-medium">{d}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Treatments */}
            <div>
              <h2 className="text-2xl font-bold">Treatments & Procedures</h2>
              <p className="mt-2 text-ink-900/60">Advanced treatment modalities performed by experienced specialists.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {dept.treatments.map((t) => (
                  <div key={t} className="flex items-center gap-3 rounded-lg border border-gray-100 p-4 shadow-sm">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-primary-600" />
                    <span className="text-sm font-medium">{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology */}
            <div className="rounded-xl2 bg-primary-50/40 p-6">
              <h2 className="text-2xl font-bold">Technology & Infrastructure</h2>
              <p className="mt-3 text-ink-900/70">
                Our {dept.name} department is equipped with state-of-the-art diagnostic and therapeutic technology, ensuring accurate diagnosis and optimal treatment outcomes for every patient.
              </p>
              <ul className="mt-4 space-y-2">
                {["Latest generation imaging equipment", "Dedicated ICU and monitoring systems", "Minimally invasive procedure suites", "24/7 on-call specialist team"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-ink-900/70">
                    <CheckCircle2 className="h-4 w-4 text-primary-600" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Linked treatments */}
            {treatments.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold">Featured Treatments</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {treatments.map((t) => (
                    <Link key={t.slug} href={`/treatments/${t.slug}`} className="group rounded-xl2 border border-gray-100 p-5 shadow-sm hover:shadow-md transition">
                      <h3 className="font-semibold group-hover:text-primary-700 transition">{t.name}</h3>
                      <p className="mt-1 text-sm text-ink-900/60">{t.summary}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-700">
                        Learn More <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ */}
            <div>
              <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
              <div className="mt-5 space-y-4">
                {FAQ.map((f) => (
                  <details key={f.q} className="group rounded-xl2 border border-gray-100 p-5 shadow-sm">
                    <summary className="cursor-pointer font-medium list-none flex justify-between items-center">
                      {f.q}
                      <span className="text-primary-600 group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <p className="mt-3 text-sm text-ink-900/60">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-lg">Book a Consultation</h3>
              <p className="mt-2 text-sm text-ink-900/60">Speak with a {dept.name} specialist today.</p>
              <Link href="/book-appointment" className="btn-primary mt-4 w-full">
                <CalendarCheck className="h-4 w-4" /> Book Appointment
              </Link>
              <a href="tel:+911412345678" className="btn-outline mt-3 w-full">
                <Phone className="h-4 w-4" /> Call: +91 141 234 5678
              </a>
            </div>

            {doctors.length > 0 && (
              <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
                <h3 className="font-semibold text-lg">Our {dept.name} Specialists</h3>
                <div className="mt-4 space-y-3">
                  {doctors.map((doc) => (
                    <Link key={doc.slug} href={`/doctors/${doc.slug}`} className="flex items-center gap-3 rounded-lg p-2 hover:bg-primary-50 transition">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-200 to-primary-400 shrink-0" />
                      <div>
                        <p className="text-sm font-medium">{doc.name}</p>
                        <p className="text-xs text-ink-900/50">{doc.spec} · {doc.exp}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-xl2 bg-primary-600 p-6 text-white">
              <h3 className="font-semibold">Emergency?</h3>
              <p className="mt-2 text-sm text-white/80">Our emergency team is available 24 hours a day, 7 days a week.</p>
              <a href="tel:+911412345678" className="mt-4 block rounded-full bg-white py-2 text-center text-sm font-semibold text-primary-700">
                Call Emergency Now
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
