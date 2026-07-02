import { notFound } from "next/navigation";
import Link from "next/link";
import { TREATMENTS, DEPARTMENTS } from "@/lib/data";
import { CalendarCheck, CheckCircle2 } from "lucide-react";

export function generateStaticParams() {
  return TREATMENTS.map((t) => ({ slug: t.slug }));
}

export default function TreatmentDetailPage({ params }: { params: { slug: string } }) {
  const treatment = TREATMENTS.find((t) => t.slug === params.slug);
  if (!treatment) return notFound();

  const dept = DEPARTMENTS.find((d) => d.slug === treatment.department);

  return (
    <section className="section-pad">
      <div className="container-x grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <span className="eyebrow">{dept?.name}</span>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{treatment.name}</h1>
          <p className="mt-4 text-ink-900/70">{treatment.summary}</p>

          <div className="mt-8 aspect-video rounded-xl2 bg-gradient-to-br from-primary-100 to-primary-300" />

          <div className="mt-8 space-y-4">
            <h2 className="text-2xl font-bold">What to Expect</h2>
            <p className="text-ink-900/70">
              Our specialists guide you through every stage — from initial consultation
              and diagnostic workup to the procedure itself and post-treatment recovery.
              Each plan is personalised to your specific condition and health goals.
            </p>
            <ul className="space-y-2">
              {["Comprehensive pre-procedure evaluation", "Minimally invasive techniques where possible", "Dedicated post-care and rehabilitation support"].map(
                (s) => (
                  <li key={s} className="flex items-center gap-2 text-sm text-ink-900/70">
                    <CheckCircle2 className="h-4 w-4 text-primary-600" /> {s}
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <aside>
          <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
            <h3 className="font-semibold">Consult Our Specialists</h3>
            <p className="mt-2 text-sm text-ink-900/60">
              Speak with a {dept?.name} expert about {treatment.name}.
            </p>
            <Link href="/book-appointment" className="btn-primary mt-4 w-full">
              <CalendarCheck className="h-4 w-4" /> Book Appointment
            </Link>
            {dept && (
              <Link
                href={`/departments/${dept.slug}`}
                className="btn-outline mt-3 w-full"
              >
                View {dept.name} Department
              </Link>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
