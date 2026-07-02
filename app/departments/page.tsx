import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { DEPARTMENTS } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export default function DepartmentsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Departments"
        title="Specialised Care, Every Step of the Way"
        description="From cardiology to oncology, our departments are equipped with advanced technology and led by experienced specialists."
      />

      <section className="section-pad">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DEPARTMENTS.map((d) => (
            <Link
              key={d.slug}
              href={`/departments/${d.slug}`}
              className="group rounded-xl2 border border-gray-100 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-40 rounded-lg bg-gradient-to-br from-primary-100 to-primary-300" />
              <h3 className="mt-4 font-heading text-xl font-semibold">{d.name}</h3>
              <p className="mt-2 text-sm text-ink-900/60">{d.summary}</p>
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
