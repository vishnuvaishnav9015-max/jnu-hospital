import { notFound } from "next/navigation";
import Link from "next/link";
import { DOCTORS, DEPARTMENTS } from "@/lib/data";
import { GraduationCap, Award, Clock, Languages, CalendarCheck, Star, CheckCircle2, Phone } from "lucide-react";

export function generateStaticParams() {
  return DOCTORS.map((d) => ({ slug: d.slug }));
}

export default function DoctorDetailPage({ params }: { params: { slug: string } }) {
  const doctor = DOCTORS.find((d) => d.slug === params.slug);
  if (!doctor) return notFound();
  const dept = DEPARTMENTS.find((d) => d.slug === doctor.department);

  return (
    <>
      {/* Hero */}
      <section className="bg-ink-900 py-16 text-white">
        <div className="container-x grid gap-10 lg:grid-cols-3 lg:items-center">
          <div className="lg:col-span-1">
            <div className="aspect-square max-w-xs rounded-xl2 bg-gradient-to-br from-primary-300 to-primary-600 mx-auto lg:mx-0" />
          </div>
          <div className="lg:col-span-2">
            <span className="eyebrow text-gold-400">{dept?.name}</span>
            <h1 className="mt-2 text-3xl font-bold sm:text-5xl">{doctor.name}</h1>
            <p className="mt-2 text-xl text-primary-300">{doctor.spec}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-white/70">
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {doctor.exp} Experience</span>
              <span className="flex items-center gap-1.5"><Languages className="h-4 w-4" /> {doctor.languages.join(", ")}</span>
              <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-gold-400 text-gold-400" /> 4.9 Rating</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/book-appointment" className="btn-primary">
                <CalendarCheck className="h-4 w-4" /> Book Appointment
              </Link>
              <a href="tel:+911412345678" className="btn-outline border-white text-white hover:bg-white/10">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-10">
            {/* About */}
            <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
              <h2 className="text-xl font-bold">About {doctor.name}</h2>
              <p className="mt-3 text-ink-900/70">
                With {doctor.exp} of clinical experience, {doctor.name} is a leading {doctor.spec} at JNU Hospital, Jaipur. Known for a compassionate approach and meticulous attention to detail, they have helped thousands of patients achieve better health outcomes across Rajasthan and beyond.
              </p>
              <p className="mt-3 text-ink-900/70">
                Their practice is grounded in evidence-based medicine, the latest clinical guidelines and a deep commitment to patient education — ensuring that every patient understands their condition and treatment plan fully.
              </p>
            </div>

            {/* Education */}
            <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary-600" /> Education & Training
              </h2>
              <p className="mt-3 text-ink-900/70">{doctor.education}</p>
            </div>

            {/* Awards */}
            <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Award className="h-5 w-5 text-primary-600" /> Awards & Recognition
              </h2>
              <ul className="mt-3 space-y-2">
                {doctor.awards.map((a) => (
                  <li key={a} className="flex items-start gap-2 text-ink-900/70 text-sm">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary-600 mt-0.5" /> {a}
                  </li>
                ))}
              </ul>
            </div>

            {/* Expertise */}
            {dept && (
              <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
                <h2 className="text-xl font-bold">Areas of Expertise</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {dept.treatments.map((t) => (
                    <span key={t} className="rounded-full bg-primary-50 px-4 py-1.5 text-sm text-primary-700">{t}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-lg">Consultation Hours</h3>
              <div className="mt-3 flex items-start gap-2 text-ink-900/70 text-sm">
                <Clock className="h-4 w-4 shrink-0 text-primary-600 mt-0.5" /> {doctor.timings}
              </div>
              <Link href="/book-appointment" className="btn-primary mt-4 w-full">
                <CalendarCheck className="h-4 w-4" /> Book Appointment
              </Link>
              <a href="tel:+911412345678" className="btn-outline mt-3 w-full">
                <Phone className="h-4 w-4" /> Call for Enquiry
              </a>
            </div>

            <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-lg">Languages Spoken</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {doctor.languages.map((l) => (
                  <span key={l} className="rounded-full bg-gray-100 px-3 py-1 text-sm">{l}</span>
                ))}
              </div>
            </div>

            {dept && (
              <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
                <h3 className="font-semibold text-lg">Department</h3>
                <p className="mt-2 text-sm text-ink-900/60">{dept.summary}</p>
                <Link href={`/departments/${dept.slug}`} className="btn-outline mt-4 w-full">
                  View {dept.name} Dept.
                </Link>
              </div>
            )}

            <div className="rounded-xl2 bg-primary-50/60 p-6">
              <div className="flex items-center gap-3">
                <div className="text-3xl font-bold text-primary-700">4.9</div>
                <div>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />)}
                  </div>
                  <p className="text-xs text-ink-900/50 mt-0.5">Based on 240+ reviews</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
