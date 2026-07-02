import PageBanner from "@/components/PageBanner";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

const CONTACTS = [
  { label: "OPD Enquiry", number: "+91 141 234 5678" },
  { label: "Emergency", number: "+91 141 234 9999" },
  { label: "International Desk", number: "+91 98765 43210" },
  { label: "Billing", number: "+91 141 234 1234" },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact Us"
        title="We're Here to Help"
        description="Reach out for appointments, medical enquiries, feedback or emergency assistance — our team is available around the clock."
      />

      {/* Quick contact bar */}
      <section className="border-b border-gray-100 bg-primary-50/40 py-8">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACTS.map((c) => (
            <a key={c.label} href={`tel:${c.number.replace(/\s/g, "")}`} className="flex items-center gap-3 rounded-xl2 bg-white p-4 shadow-sm hover:shadow-md transition">
              <Phone className="h-5 w-5 shrink-0 text-primary-600" />
              <div>
                <p className="text-xs text-ink-900/50">{c.label}</p>
                <p className="text-sm font-semibold">{c.number}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid gap-12 lg:grid-cols-2">

          {/* Form */}
          <div>
            <span className="eyebrow">Send a Message</span>
            <h2 className="mt-3 text-2xl font-bold">Get in Touch</h2>
            <p className="mt-2 text-ink-900/60">Fill in the form and our team will respond within 2 business hours.</p>

            <form className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Full Name *</label>
                  <input type="text" placeholder="Your full name" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Phone Number *</label>
                  <input type="tel" placeholder="+91 98765 43210" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Email Address</label>
                <input type="email" placeholder="you@email.com" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Subject</label>
                <select className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-ink-900/70 focus:border-primary-500 focus:outline-none">
                  <option>Appointment Enquiry</option>
                  <option>Medical Records Request</option>
                  <option>Billing Query</option>
                  <option>Feedback / Complaint</option>
                  <option>International Patient Enquiry</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Message *</label>
                <textarea rows={5} placeholder="Write your message here..." className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none" />
              </div>
              <button type="submit" className="btn-primary w-full py-3.5">Send Message</button>
              <p className="text-center text-xs text-ink-900/40">We respect your privacy. Your information will not be shared with third parties.</p>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="overflow-hidden rounded-xl2 border border-gray-100 shadow-sm">
              <iframe
                title="JNU Hospital Location"
                src="https://www.google.com/maps?q=Jagatpura,Jaipur&output=embed"
                className="h-80 w-full"
                loading="lazy"
              />
            </div>

            <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm space-y-5">
              <div className="flex gap-4">
                <MapPin className="h-5 w-5 shrink-0 text-primary-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Hospital Address</p>
                  <p className="mt-1 text-sm text-ink-900/70">JNU Hospital, Jagatpura, Jaipur, Rajasthan — 302 017</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="h-5 w-5 shrink-0 text-primary-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Phone</p>
                  <p className="mt-1 text-sm text-ink-900/70">+91 141 234 5678 (OPD)<br />+91 141 234 9999 (Emergency)</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="h-5 w-5 shrink-0 text-primary-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Email</p>
                  <p className="mt-1 text-sm text-ink-900/70">care@jnuhospital.in<br />international@jnuhospital.in</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="h-5 w-5 shrink-0 text-primary-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">OPD Hours</p>
                  <p className="mt-1 text-sm text-ink-900/70">Mon–Sat: 8:00 AM – 8:00 PM<br />Sunday: 9:00 AM – 2:00 PM<br />Emergency: 24/7</p>
                </div>
              </div>
              <div className="flex gap-4">
                <MessageCircle className="h-5 w-5 shrink-0 text-green-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">WhatsApp</p>
                  <a href="https://wa.me/911412345678" className="mt-1 text-sm text-green-600 hover:underline">+91 141 234 5678</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
