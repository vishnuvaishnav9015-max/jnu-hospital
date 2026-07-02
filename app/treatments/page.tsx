import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { TREATMENTS } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export default function TreatmentsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Treatments & Procedures"
        title="Advanced Treatments, Proven Outcomes"
        description="Explore our range of medical and surgical treatments backed by the latest technology and expert care."
      />
      <section className="section-pad">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((t) => (
            <Link
              key={t.slug}
              href={`/treatments/${t.slug}`}
              className="group rounded-xl2 border border-gray-100 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="eyebrow">{t.department}</span>
              <h3 className="mt-2 font-heading text-xl font-semibold">{t.name}</h3>
              <p className="mt-2 text-sm text-ink-900/60">{t.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-700">
                Learn More <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
