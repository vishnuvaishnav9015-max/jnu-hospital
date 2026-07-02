import PageBanner from "@/components/PageBanner";
import { Briefcase, MapPin, Clock, Users, Heart, Award } from "lucide-react";

const JOBS = [
  { title: "Staff Nurse – ICU", dept: "Nursing", type: "Full-time", location: "Jaipur", exp: "2+ years" },
  { title: "Cardiac Cath Lab Technician", dept: "Cardiology", type: "Full-time", location: "Jaipur", exp: "3+ years" },
  { title: "Front Office Executive", dept: "Administration", type: "Full-time", location: "Jaipur", exp: "1+ year" },
  { title: "Senior Physiotherapist", dept: "Rehabilitation", type: "Full-time", location: "Jaipur", exp: "4+ years" },
  { title: "Medical Social Worker", dept: "Patient Services", type: "Full-time", location: "Jaipur", exp: "2+ years" },
  { title: "Radiology Technician", dept: "Radiology", type: "Full-time", location: "Jaipur", exp: "3+ years" },
  { title: "Billing Executive", dept: "Finance", type: "Full-time", location: "Jaipur", exp: "1+ year" },
  { title: "Resident Medical Officer", dept: "Medicine", type: "Full-time", location: "Jaipur", exp: "Internship completed" },
];

const BENEFITS = [
  { icon: Heart, title: "Health Coverage", text: "Comprehensive medical insurance for you and your family, including dental and vision." },
  { icon: Award, title: "Learning & Growth", text: "CME programs, workshops, international training and clear career progression paths." },
  { icon: Users, title: "Great Team", text: "Work alongside 150+ specialists and a supportive, collaborative clinical team." },
  { icon: Clock, title: "Work-Life Balance", text: "Structured shifts, leave policies and a culture that respects personal time." },
];

export default function CareersPage() {
  return (
    <>
      <PageBanner
        eyebrow="Careers"
        title="Build Your Career With Us"
        description="Join a team of 1,500+ dedicated healthcare professionals committed to clinical excellence and compassionate patient care."
      />

      {/* Why Join */}
      <section className="section-pad bg-primary-50/40">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Why JNU Hospital</span>
            <h2 className="mt-3 text-3xl font-bold">A Place Where Careers Thrive</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b) => (
              <div key={b.title} className="rounded-xl2 bg-white p-6 shadow-sm text-center">
                <div className="mx-auto rounded-full bg-primary-50 p-3 w-fit">
                  <b.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="mt-4 font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-ink-900/60">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs */}
      <section className="section-pad">
        <div className="container-x">
          <div className="mb-8">
            <span className="eyebrow">Open Positions</span>
            <h2 className="mt-3 text-3xl font-bold">Current Vacancies</h2>
          </div>
          <div className="space-y-4">
            {JOBS.map((job) => (
              <div key={job.title} className="flex flex-col gap-4 rounded-xl2 border border-gray-100 p-6 shadow-sm hover:shadow-md transition sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{job.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-ink-900/60">
                    <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {job.dept}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {job.type}</span>
                    <span className="flex items-center gap-1"><Award className="h-4 w-4" /> {job.exp} exp.</span>
                  </div>
                </div>
                <a href="mailto:careers@jnuhospital.in" className="btn-outline shrink-0">Apply Now</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit CV */}
      <section className="bg-ink-900 py-16 text-white">
        <div className="container-x grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow text-gold-400">Don't See a Fit?</span>
            <h2 className="mt-3 text-3xl font-bold">Send Us Your CV</h2>
            <p className="mt-3 text-white/70">We're always looking for talented healthcare professionals. Send your resume and we'll reach out when a suitable role opens.</p>
          </div>
          <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input type="text" placeholder="Full Name" className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-white/50 focus:outline-none" />
              <input type="email" placeholder="Email Address" className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-white/50 focus:outline-none" />
            </div>
            <input type="text" placeholder="Current Designation" className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-white/50 focus:outline-none" />
            <textarea rows={3} placeholder="Brief note about yourself..." className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-white/50 focus:outline-none" />
            <button type="submit" className="w-full rounded-full bg-primary-600 py-3 text-sm font-semibold text-white hover:bg-primary-700">Submit Application</button>
          </form>
        </div>
      </section>
    </>
  );
}
