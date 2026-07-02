import PageBanner from "@/components/PageBanner";
import { DEPARTMENTS, DOCTORS } from "@/lib/data";
import { CalendarCheck, Phone, Clock, Shield } from "lucide-react";

export default function BookAppointmentPage() {
  return (
    <>
      <PageBanner
        eyebrow="Book Appointment"
        title="Schedule Your Visit"
        description="Book a consultation with our expert specialists — online, by phone or walk-in. Confirmation within 2 hours."
      />

      <section className="section-pad">
        <div className="container-x grid gap-12 lg:grid-cols-3">

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="rounded-xl2 border border-gray-100 p-8 shadow-sm">
              <h2 className="text-2xl font-bold">Fill Appointment Details</h2>
              <p className="mt-1 text-sm text-ink-900/60">All fields marked * are required.</p>

              <form className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Full Name *</label>
                    <input type="text" placeholder="Patient's full name" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Age *</label>
                    <input type="number" placeholder="Age in years" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none" />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Phone Number *</label>
                    <input type="tel" placeholder="+91 98765 43210" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Email Address</label>
                    <input type="email" placeholder="you@email.com" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none" />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Select Department *</label>
                    <select className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-ink-900/70 focus:border-primary-500 focus:outline-none">
                      <option value="">Choose Department</option>
                      {DEPARTMENTS.map((d) => <option key={d.slug}>{d.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Preferred Doctor</label>
                    <select className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-ink-900/70 focus:border-primary-500 focus:outline-none">
                      <option value="">No Preference</option>
                      {DOCTORS.map((d) => <option key={d.slug}>{d.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Preferred Date *</label>
                    <input type="date" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-ink-900/70 focus:border-primary-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Preferred Time</label>
                    <select className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-ink-900/70 focus:border-primary-500 focus:outline-none">
                      <option>Morning (9 AM – 12 PM)</option>
                      <option>Afternoon (12 PM – 4 PM)</option>
                      <option>Evening (4 PM – 8 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium">Type of Visit</label>
                  <div className="flex flex-wrap gap-3">
                    {["First Consultation", "Follow-up", "Second Opinion", "Health Package"].map((v) => (
                      <label key={v} className="flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm hover:border-primary-500">
                        <input type="radio" name="visit" className="accent-primary-600" /> {v}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium">Symptoms / Reason for Visit</label>
                  <textarea rows={4} placeholder="Briefly describe your symptoms or reason for the appointment..." className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none" />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium">Insurance / TPA (if applicable)</label>
                  <input type="text" placeholder="Insurance provider name" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none" />
                </div>

                <button type="submit" className="btn-primary w-full py-4 text-base">
                  <CalendarCheck className="h-5 w-5" /> Confirm Appointment Request
                </button>
                <p className="text-center text-xs text-ink-900/40">
                  Our team will call you within 2 hours to confirm the final appointment slot.
                </p>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="rounded-xl2 bg-primary-50/60 p-6">
              <h3 className="font-semibold text-lg">Prefer to Call?</h3>
              <p className="mt-2 text-sm text-ink-900/60">Speak directly with our appointment team.</p>
              <a href="tel:+911412345678" className="btn-primary mt-4 w-full">
                <Phone className="h-4 w-4" /> +91 141 234 5678
              </a>
              <p className="mt-3 text-center text-xs text-ink-900/40">Available Mon–Sat, 8 AM – 8 PM</p>
            </div>

            <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-lg">What to Bring</h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-900/70">
                {["Valid government ID", "Previous medical reports/scans", "Current medication list", "Insurance card (if applicable)", "Referral letter (if any)"].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CalendarCheck className="h-4 w-4 shrink-0 text-primary-600 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-lg">OPD Timings</h3>
              <div className="mt-3 space-y-2 text-sm text-ink-900/70">
                <div className="flex justify-between"><span>Mon – Sat</span><span className="font-medium">8 AM – 8 PM</span></div>
                <div className="flex justify-between"><span>Sunday</span><span className="font-medium">9 AM – 2 PM</span></div>
                <div className="flex justify-between"><span>Emergency</span><span className="font-medium text-red-600">24/7</span></div>
              </div>
            </div>

            <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-primary-600" />
                <div>
                  <p className="font-semibold text-sm">Your Privacy is Safe</p>
                  <p className="text-xs text-ink-900/50 mt-0.5">Information shared is kept strictly confidential and used only for appointment scheduling.</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl2 bg-red-50 p-5">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-red-600" />
                <p className="font-semibold text-sm text-red-700">Medical Emergency?</p>
              </div>
              <a href="tel:+911412349999" className="mt-3 block rounded-full bg-red-600 py-2.5 text-center text-sm font-semibold text-white">
                Call Emergency: +91 141 234 9999
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
