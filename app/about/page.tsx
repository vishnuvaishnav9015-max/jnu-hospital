import PageBanner from "@/components/PageBanner";
import { ShieldCheck, HeartHandshake, Award, Users, CheckCircle2, Star } from "lucide-react";

const VALUES = [
  { icon: HeartHandshake, title: "Patient First", text: "Every decision we make starts and ends with what is best for the patient — from diagnosis to discharge and beyond." },
  { icon: ShieldCheck, title: "Clinical Excellence", text: "NABH-accredited protocols, continuous quality improvement and evidence-based medicine at every step." },
  { icon: Award, title: "Trusted Expertise", text: "150+ specialists across 40+ medical disciplines, each a leader in their field with decades of combined experience." },
  { icon: Users, title: "Community Care", text: "Accessible healthcare programs, free health camps and wellness initiatives for all sections of Jaipur society." },
];

const MILESTONES = [
  { year: "2000", event: "JNU Hospital founded with a vision to bring world-class healthcare to Jaipur" },
  { year: "2005", event: "Launched 24/7 Emergency & Trauma Centre — first of its kind in the region" },
  { year: "2010", event: "Received NABH Accreditation for clinical excellence and patient safety" },
  { year: "2015", event: "Expanded to 400 beds with dedicated ICU, NICU and cardiac care units" },
  { year: "2019", event: "Opened International Patient Services division serving 20+ countries" },
  { year: "2024", event: "Crossed 1 million patients treated — a landmark in healthcare excellence" },
];

const STATS = [
  { value: "25+", label: "Years of Excellence" },
  { value: "150+", label: "Expert Doctors" },
  { value: "400+", label: "Hospital Beds" },
  { value: "1M+", label: "Patients Treated" },
  { value: "40+", label: "Specialities" },
  { value: "20+", label: "Countries Served" },
];

const ACCREDITATIONS = [
  "NABH Accredited Hospital",
  "ISO 9001:2015 Certified",
  "JCI Standards Compliant",
  "NABL Certified Laboratory",
  "Green OT Certified",
  "Fire Safety Certified",
];

const LEADERSHIP = [
  { name: "Dr. Suresh Gupta", role: "Chairman & Managing Director", exp: "35+ years in healthcare leadership" },
  { name: "Dr. Meena Agarwal", role: "Medical Director", exp: "28+ years in clinical medicine" },
  { name: "Mr. Rajat Sharma", role: "Chief Executive Officer", exp: "20+ years in hospital management" },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Us"
        title="Caring for Jaipur, Since 2000"
        description="JNU Hospital is a premium multi-speciality healthcare institution combining advanced medical technology with compassionate, patient-centred care — trusted by over a million patients."
      />

      {/* Stats */}
      <section className="border-b border-gray-100 bg-white py-12">
        <div className="container-x grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-heading text-3xl font-bold text-primary-700">{s.value}</div>
              <div className="mt-1 text-xs text-ink-900/60">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="section-pad">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="aspect-[4/3] rounded-xl2 bg-gradient-to-br from-primary-100 to-primary-300" />
          <div>
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Built on Trust, Driven by Innovation</h2>
            <p className="mt-4 text-ink-900/70">
              Founded in 2000, JNU Hospital began with a single mission: to make world-class healthcare accessible to every family in Jaipur. Over two decades, we have grown from a 50-bed facility into a 400-bed multi-speciality hospital, housing 40+ departments, 150+ expert physicians and the most advanced medical technology in Rajasthan.
            </p>
            <p className="mt-4 text-ink-900/70">
              Our team of expert doctors, nurses and support staff work in perfect synergy to deliver outcomes that matter — faster recoveries, fewer complications and a healthcare experience built around dignity and respect.
            </p>
            <p className="mt-4 text-ink-900/70">
              Today, JNU Hospital is NABH-accredited, ISO-certified and recognised as one of India's leading multi-speciality hospitals — yet our founding values remain unchanged: compassion, excellence and community.
            </p>
            <ul className="mt-6 space-y-2">
              {["24/7 Emergency & Trauma Care", "Advanced Robotic Surgery", "International Patient Services", "Free Health Camps Monthly"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-ink-900/70">
                  <CheckCircle2 className="h-4 w-4 text-primary-600" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-primary-50/40">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our Values</span>
            <h2 className="mt-3 text-3xl font-bold">What Drives Us Every Day</h2>
            <p className="mt-4 text-ink-900/60">Our core values are not just words on a wall — they guide every clinical decision, every patient interaction and every investment we make.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-xl2 bg-white p-6 shadow-sm hover:shadow-md transition">
                <div className="rounded-full bg-primary-50 p-3 w-fit">
                  <v.icon className="h-7 w-7 text-primary-600" />
                </div>
                <h3 className="mt-4 font-semibold text-lg">{v.title}</h3>
                <p className="mt-2 text-sm text-ink-900/60">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our Journey</span>
            <h2 className="mt-3 text-3xl font-bold">25 Years of Milestones</h2>
          </div>
          <div className="mt-12 relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 hidden lg:block" />
            <div className="space-y-8">
              {MILESTONES.map((m, i) => (
                <div key={m.year} className={`flex flex-col lg:flex-row gap-6 lg:gap-12 items-start lg:items-center ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                  <div className="flex-1">
                    <div className={`rounded-xl2 border border-gray-100 p-6 shadow-sm ${i % 2 === 0 ? "lg:text-right" : ""}`}>
                      <span className="eyebrow">{m.year}</span>
                      <p className="mt-2 text-ink-900/70">{m.event}</p>
                    </div>
                  </div>
                  <div className="hidden lg:flex h-10 w-10 rounded-full bg-primary-600 text-white items-center justify-center text-sm font-bold shrink-0 z-10">
                    {i + 1}
                  </div>
                  <div className="flex-1 hidden lg:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-pad bg-ink-900 text-white">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow text-gold-400">Leadership</span>
            <h2 className="mt-3 text-3xl font-bold">Guided by Visionary Leaders</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {LEADERSHIP.map((l) => (
              <div key={l.name} className="rounded-xl2 border border-white/10 bg-white/5 p-6 text-center">
                <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-primary-300 to-primary-600" />
                <h3 className="mt-4 font-heading text-lg font-semibold">{l.name}</h3>
                <p className="text-sm text-primary-300">{l.role}</p>
                <p className="mt-2 text-xs text-white/50">{l.exp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="section-pad">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Accreditations & Certifications</span>
            <h2 className="mt-3 text-3xl font-bold">Recognised for Excellence</h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {ACCREDITATIONS.map((a) => (
              <div key={a} className="flex flex-col items-center gap-3 rounded-xl2 border border-gray-100 p-5 text-center shadow-sm">
                <Star className="h-7 w-7 text-gold-500" />
                <span className="text-xs font-medium text-ink-900/70">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
