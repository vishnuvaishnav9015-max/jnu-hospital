import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { Plane, Languages, Hotel, Stethoscope, FileText, Phone, CheckCircle2, Globe } from "lucide-react";

const STEPS = [
  { icon: FileText, step: "01", title: "Share Medical Reports", text: "Email or upload your medical records, scans and reports. Our international desk reviews them within 24 hours." },
  { icon: Stethoscope, step: "02", title: "Get Expert Opinion", text: "A senior specialist reviews your case and provides a detailed medical opinion and treatment plan within 48 hours." },
  { icon: Plane, step: "03", title: "Travel Assistance", text: "We issue visa invitation letters, assist with travel arrangements and arrange airport pickup from Jaipur airport." },
  { icon: Hotel, step: "04", title: "Accommodation", text: "Our team arranges comfortable accommodation for patients and accompanying family near the hospital." },
  { icon: Languages, step: "05", title: "Language Support", text: "Dedicated interpreters for Arabic, Russian, Swahili, French, Bangla and more — for a stress-free experience." },
  { icon: Phone, step: "06", title: "Post-Treatment Follow-up", text: "We provide telemedicine follow-ups after you return home, ensuring continuity of care across borders." },
];

const COUNTRIES = ["UAE", "Saudi Arabia", "Kenya", "Nigeria", "Bangladesh", "Afghanistan", "Iraq", "Ethiopia", "Russia", "UK", "USA", "Canada", "Australia", "Nepal", "Sri Lanka", "Maldives", "Oman", "Kuwait"];

const SPECIALITIES = ["Cardiac Surgery", "Joint Replacement", "Cancer Treatment", "Neurosurgery", "Spine Surgery", "Kidney Transplant", "IVF & Fertility", "Bariatric Surgery"];

export default function InternationalPatientsPage() {
  return (
    <>
      <PageBanner
        eyebrow="International Patients"
        title="World-Class Healthcare, Globally Accessible"
        description="A dedicated International Patient Services team makes your treatment journey at JNU Hospital seamless — from first consultation to post-treatment follow-up."
      />

      {/* Stats */}
      <section className="border-b border-gray-100 bg-primary-50/40 py-10">
        <div className="container-x grid grid-cols-2 gap-6 sm:grid-cols-4 text-center">
          {[["20+", "Countries Served"], ["5,000+", "International Patients"], ["48hrs", "Medical Opinion"], ["24/7", "Helpline"]].map(([v, l]) => (
            <div key={l}>
              <div className="font-heading text-3xl font-bold text-primary-700">{v}</div>
              <div className="mt-1 text-sm text-ink-900/60">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="section-pad">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">How It Works</span>
            <h2 className="mt-3 text-3xl font-bold">Your Journey to Better Health</h2>
            <p className="mt-3 text-ink-900/60">Our International Patient Services team handles every detail — so you can focus entirely on your health.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.step} className="rounded-xl2 border border-gray-100 p-6 shadow-sm hover:shadow-md transition">
                <div className="flex items-center gap-3">
                  <span className="font-heading text-3xl font-bold text-primary-100">{s.step}</span>
                  <div className="rounded-full bg-primary-50 p-2">
                    <s.icon className="h-5 w-5 text-primary-600" />
                  </div>
                </div>
                <h3 className="mt-3 font-semibold text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-900/60">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialities */}
      <section className="section-pad bg-primary-50/40">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Top Treatments</span>
            <h2 className="mt-3 text-3xl font-bold">Most Sought-After Specialities</h2>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {SPECIALITIES.map((s) => (
              <div key={s} className="flex items-center gap-2 rounded-full border border-primary-200 bg-white px-5 py-2.5 text-sm font-medium text-primary-700 shadow-sm">
                <CheckCircle2 className="h-4 w-4" /> {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries */}
      <section className="section-pad">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <Globe className="mx-auto h-10 w-10 text-primary-600" />
            <h2 className="mt-4 text-3xl font-bold">Patients from Around the World</h2>
            <p className="mt-3 text-ink-900/60">We have welcomed patients from over 20 countries, providing them world-class care at a fraction of Western costs.</p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {COUNTRIES.map((c) => (
              <span key={c} className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-ink-900/70">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 py-16 text-white">
        <div className="container-x grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h3 className="text-3xl font-bold">Ready to Begin Your Treatment Journey?</h3>
            <p className="mt-3 text-white/80">Contact our International Patient Desk and receive a free medical opinion within 48 hours.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/book-appointment" className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary-700 text-center hover:bg-gray-100">
              Request Medical Opinion
            </Link>
            <a href="mailto:international@jnuhospital.in" className="rounded-full border-2 border-white px-7 py-3 text-sm font-semibold text-white text-center hover:bg-white/10">
              Email International Desk
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
