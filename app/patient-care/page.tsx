import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { Bed, FileText, CreditCard, HeartPulse, Utensils, Wifi, Car, Phone } from "lucide-react";

const SERVICES = [
  { icon: Bed, title: "Inpatient Rooms", text: "Private, semi-private and general ward options — all with modern amenities, round-the-clock nursing and attendant facilities." },
  { icon: HeartPulse, title: "ICU & Critical Care", text: "State-of-the-art Medical, Surgical, Cardiac, Neuro and Neonatal ICUs with 24/7 intensivist coverage and real-time monitoring." },
  { icon: FileText, title: "Medical Records", text: "Digital health records accessible online — discharge summaries, prescriptions, lab reports and imaging available anytime." },
  { icon: CreditCard, title: "Billing & Insurance", text: "Transparent, itemised billing with cashless insurance support for 50+ TPA partners and major insurance providers." },
  { icon: HeartPulse, title: "Rehabilitation", text: "Comprehensive physiotherapy, occupational therapy and speech therapy programs tailored to post-treatment recovery." },
  { icon: Utensils, title: "Patient Nutrition", text: "Hospital dieticians plan personalised, medically-approved meals — including diabetic, cardiac, post-op and special diets." },
  { icon: Wifi, title: "Wi-Fi & Comfort", text: "Complimentary Wi-Fi in all rooms, entertainment systems and dedicated attendant couches in private rooms." },
  { icon: Car, title: "Transport Services", text: "Hospital-arranged taxi, ambulance transfer and shuttle services for patients and their families." },
];

const INSURANCE = ["Star Health", "HDFC Ergo", "Bajaj Allianz", "New India Assurance", "United India", "National Insurance", "Religare", "Aditya Birla Health", "Max Bupa", "ICICI Lombard"];

const ROOM_TYPES = [
  { name: "Private Room", features: ["Single patient occupancy", "Private attached bathroom", "Attendant sofa-cum-bed", "LCD TV & Wi-Fi", "Air conditioned", "Room service meals"], price: "Starting ₹4,500/night" },
  { name: "Semi-Private Room", features: ["2 patient capacity", "Shared bathroom", "1 attendant chair", "Shared TV", "Air conditioned", "Standard meals"], price: "Starting ₹2,500/night" },
  { name: "General Ward", features: ["4–6 patient capacity", "Shared bathroom", "Fan ventilated", "Standard meals", "Nursing station access"], price: "Starting ₹1,200/night" },
];

export default function PatientCarePage() {
  return (
    <>
      <PageBanner
        eyebrow="Patient Care"
        title="Comfort, Care & Convenience"
        description="From admission to discharge and beyond — our patient care services are designed around your comfort, dignity and speedy recovery."
      />

      {/* Services Grid */}
      <section className="section-pad">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our Services</span>
            <h2 className="mt-3 text-3xl font-bold">Everything You Need Under One Roof</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <div key={s.title} className="rounded-xl2 border border-gray-100 p-6 shadow-sm hover:shadow-md transition">
                <div className="rounded-full bg-primary-50 p-3 w-fit">
                  <s.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-900/60">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Types */}
      <section className="section-pad bg-primary-50/40">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Accommodation</span>
            <h2 className="mt-3 text-3xl font-bold">Room Categories</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {ROOM_TYPES.map((r) => (
              <div key={r.name} className="rounded-xl2 bg-white border border-gray-100 p-6 shadow-sm">
                <div className="h-36 rounded-lg bg-gradient-to-br from-primary-100 to-primary-200" />
                <h3 className="mt-4 font-heading text-xl font-semibold">{r.name}</h3>
                <ul className="mt-3 space-y-1.5">
                  {r.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-ink-900/70">
                      <span className="text-primary-600">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-semibold text-primary-700">{r.price}</p>
                <Link href="/book-appointment" className="btn-outline mt-4 w-full">Enquire Now</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission & Visiting */}
      <section className="section-pad">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div className="rounded-xl2 border border-gray-100 p-8 shadow-sm">
            <h2 className="text-2xl font-bold">Admission Process</h2>
            <ol className="mt-6 space-y-5">
              {[
                ["Doctor Consultation", "Visit OPD or Emergency for evaluation and admission advice."],
                ["Registration", "Complete admission formalities at the Admission Desk with valid ID and insurance card."],
                ["Financial Verification", "Insurance pre-authorization or advance payment as per hospital policy."],
                ["Room Allotment", "Room assigned based on availability and preference. Ward orientation by nursing staff."],
                ["Inpatient Care Begins", "Nursing team initiates care plan as per doctor's orders."],
              ].map(([title, text], i) => (
                <li key={title as string} className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white">{i + 1}</div>
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="mt-0.5 text-sm text-ink-900/60">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl2 border border-gray-100 p-8 shadow-sm">
              <h2 className="text-2xl font-bold">Visiting Hours</h2>
              <div className="mt-5 space-y-4 text-sm text-ink-900/70">
                {[
                  ["General Wards", "10:00 AM – 12:00 PM and 5:00 PM – 7:00 PM"],
                  ["Private Rooms", "8:00 AM – 9:00 PM (one attendant permitted overnight)"],
                  ["ICU / NICU", "11:00 AM – 11:30 AM and 6:00 PM – 6:30 PM (one visitor only)"],
                  ["Paediatric Ward", "Parents allowed 24/7; other visitors 4:00 PM – 6:00 PM"],
                ].map(([ward, time]) => (
                  <div key={ward as string} className="flex justify-between border-b border-gray-100 pb-3">
                    <span className="font-medium">{ward}</span>
                    <span className="text-ink-900/60 text-right max-w-[55%]">{time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl2 bg-primary-50/60 p-6">
              <h3 className="font-semibold flex items-center gap-2"><Phone className="h-5 w-5 text-primary-600" /> Patient Helpdesk</h3>
              <p className="mt-2 text-sm text-ink-900/60">For queries about room availability, discharge, bills or medical records:</p>
              <a href="tel:+911412345678" className="mt-3 block font-semibold text-primary-700 hover:underline">+91 141 234 5678</a>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section className="section-pad bg-ink-900 text-white">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow text-gold-400">Cashless Treatment</span>
            <h2 className="mt-3 text-3xl font-bold">50+ Insurance Partners</h2>
            <p className="mt-3 text-white/70">We accept cashless claims from all major insurance providers and TPAs. Our billing team handles the entire process so you can focus on recovery.</p>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {INSURANCE.map((ins) => (
              <span key={ins} className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium">{ins}</span>
            ))}
            <span className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium">+ 40 more</span>
          </div>
        </div>
      </section>
    </>
  );
}
