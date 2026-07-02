import { PhoneCall, Ambulance, Clock, ShieldCheck, MapPin, AlertTriangle } from "lucide-react";
import Link from "next/link";

const SERVICES = [
  { icon: Clock, title: "24/7 Availability", text: "Our emergency department never closes. Trauma specialists, intensivists and nursing staff are on duty around the clock, every day of the year." },
  { icon: Ambulance, title: "Advanced Ambulance Fleet", text: "GPS-enabled, fully-equipped ambulances with trained paramedics, cardiac monitors, ventilators and life-support systems for safe patient transport." },
  { icon: ShieldCheck, title: "Dedicated Trauma Bay", text: "Fully equipped Level II trauma centre with resuscitation bays, rapid-response surgical teams and direct access to the cath lab and OT." },
  { icon: AlertTriangle, title: "Rapid Triage", text: "All incoming emergencies are triaged within 5 minutes of arrival using standardised protocols to ensure the most critical cases are seen first." },
];

const EMERGENCY_CONTACTS = [
  { label: "Emergency Helpline", number: "+91 141 234 9999", note: "24/7" },
  { label: "Ambulance", number: "+91 141 234 1080", note: "24/7" },
  { label: "ICU Desk", number: "+91 141 234 5050", note: "24/7" },
  { label: "OPD Enquiry", number: "+91 141 234 5678", note: "8 AM – 8 PM" },
];

const SIGNS = [
  "Chest pain or tightness",
  "Sudden severe headache",
  "Difficulty breathing",
  "Stroke symptoms (FAST)",
  "Severe abdominal pain",
  "High fever with seizures",
  "Major trauma or injury",
  "Unconsciousness",
  "Severe allergic reaction",
  "Uncontrolled bleeding",
];

export default function EmergencyPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-red-700 py-20 text-white">
        <div className="container-x text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-red-200">24/7 Emergency Services</span>
          <h1 className="mt-3 text-3xl font-bold sm:text-5xl">Emergency Care, Without Delay</h1>
          <p className="mx-auto mt-4 max-w-2xl text-red-100">
            JNU Hospital's emergency department is staffed round the clock with trauma specialists, critical care teams, neurosurgeons, cardiologists and a fully equipped ambulance fleet — ready to respond within minutes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="tel:+911412349999" className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-red-700 shadow-lg hover:bg-red-50">
              <PhoneCall className="h-5 w-5" /> Emergency: +91 141 234 9999
            </a>
            <a href="tel:+911412341080" className="inline-flex items-center gap-2 rounded-full border-2 border-white px-8 py-4 text-lg font-bold text-white hover:bg-white/10">
              <Ambulance className="h-5 w-5" /> Ambulance: +91 141 234 1080
            </a>
          </div>
        </div>
      </section>

      {/* Quick contacts */}
      <section className="border-b border-gray-100 bg-red-50 py-8">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EMERGENCY_CONTACTS.map((c) => (
            <a key={c.label} href={`tel:${c.number.replace(/\s/g, "")}`} className="flex items-center gap-3 rounded-xl2 bg-white p-4 shadow-sm hover:shadow-md transition">
              <PhoneCall className="h-5 w-5 shrink-0 text-red-600" />
              <div>
                <p className="text-xs text-ink-900/50">{c.label} · {c.note}</p>
                <p className="text-sm font-semibold">{c.number}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="section-pad">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our Emergency Services</span>
            <h2 className="mt-3 text-3xl font-bold">Built for Every Emergency</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <div key={s.title} className="rounded-xl2 border border-gray-100 p-6 shadow-sm hover:shadow-md transition">
                <div className="rounded-full bg-red-50 p-3 w-fit">
                  <s.icon className="h-7 w-7 text-red-600" />
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-900/60">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warning signs */}
      <section className="section-pad bg-red-50">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow text-red-700">When to Call 999</span>
            <h2 className="mt-3 text-3xl font-bold">Signs You Need Emergency Care</h2>
            <p className="mt-3 text-ink-900/60">Do not wait — call our emergency helpline or visit the ER immediately if you experience any of the following:</p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {SIGNS.map((s) => (
              <div key={s} className="flex items-center gap-2 rounded-lg bg-white p-4 shadow-sm text-sm font-medium">
                <AlertTriangle className="h-4 w-4 shrink-0 text-red-500" /> {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section-pad">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-xl2 border border-gray-100 shadow-sm">
            <iframe
              title="JNU Hospital Emergency Location"
              src="https://www.google.com/maps?q=Jagatpura,Jaipur&output=embed"
              className="h-80 w-full"
              loading="lazy"
            />
          </div>
          <div>
            <span className="eyebrow">Emergency Location</span>
            <h2 className="mt-3 text-3xl font-bold">Find Our Emergency Entrance</h2>
            <div className="mt-4 flex items-start gap-3 text-ink-900/70">
              <MapPin className="h-5 w-5 shrink-0 text-primary-600 mt-0.5" />
              <p>JNU Hospital, Jagatpura, Jaipur, Rajasthan — 302 017<br />Emergency entrance is on the north side of the building, open 24/7.</p>
            </div>
            <div className="mt-6 space-y-3">
              <a href="tel:+911412349999" className="flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700 w-fit">
                <PhoneCall className="h-4 w-4" /> Call Emergency Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
