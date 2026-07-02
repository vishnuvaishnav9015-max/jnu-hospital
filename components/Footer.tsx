import Link from "next/link";
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-white">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-heading text-lg font-bold">JNU Hospital</h3>
          <p className="mt-3 text-sm text-white/70">
            Premium multi-speciality healthcare in Jaipur, combining
            advanced technology with compassionate care.
          </p>
          <div className="mt-4 flex gap-3">
            <Facebook className="h-5 w-5 text-white/70 hover:text-white" />
            <Instagram className="h-5 w-5 text-white/70 hover:text-white" />
            <Youtube className="h-5 w-5 text-white/70 hover:text-white" />
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-semibold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {["About", "Doctors", "Departments", "Careers", "Blog"].map(
              (l) => (
                <li key={l}>
                  <Link href={`/${l.toLowerCase()}`} className="hover:text-white">
                    {l}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold">Patients</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {[
              ["Patient Care", "/patient-care"],
              ["International Patients", "/international-patients"],
              ["Health Packages", "/health-packages"],
              ["Book Appointment", "/book-appointment"],
              ["Privacy Policy", "/privacy-policy"],
            ].map(([label, href]) => (
              <li key={label}>
                <Link href={href} className="hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold">Contact</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-2">
              <MapPin className="h-5 w-5 shrink-0 text-primary-300" />
              JNU Hospital, Jagatpura, Jaipur, Rajasthan
            </li>
            <li className="flex gap-2">
              <Phone className="h-5 w-5 shrink-0 text-primary-300" /> +91 887
              757 7771
            </li>
            <li className="flex gap-2">
              <Mail className="h-5 w-5 shrink-0 text-primary-300" />
              care@jnuhospital.in
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} JNU Hospital. All rights reserved.
      </div>
    </footer>
  );
}
