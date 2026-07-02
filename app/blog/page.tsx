import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { BLOGS } from "@/lib/data";
import { ArrowRight, Clock } from "lucide-react";

const CATEGORIES = ["All", "Cardiology", "Neurology", "Orthopedics", "Oncology", "Pediatrics", "Wellness"];

export default function BlogPage() {
  return (
    <>
      <PageBanner
        eyebrow="Health Blog"
        title="Insights From Our Medical Experts"
        description="Stay informed with the latest health tips, treatment updates, medical breakthroughs and wellness guidance from JNU Hospital's specialists."
      />

      {/* Category filter */}
      <section className="border-b border-gray-100 bg-white py-6 sticky top-20 z-30">
        <div className="container-x flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button key={c} className={`rounded-full px-4 py-2 text-xs font-medium transition ${c === "All" ? "bg-primary-600 text-white" : "bg-gray-100 text-ink-900/70 hover:bg-gray-200"}`}>
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          {/* Featured */}
          <div className="mb-12">
            <span className="eyebrow">Featured Article</span>
            <Link href={`/blog/${BLOGS[0].slug}`} className="group mt-5 grid gap-6 overflow-hidden rounded-xl2 border border-gray-100 shadow-sm hover:shadow-xl transition lg:grid-cols-2">
              <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-300 lg:aspect-auto lg:min-h-[280px]" />
              <div className="flex flex-col justify-center p-8">
                <span className="eyebrow">{BLOGS[0].category}</span>
                <h2 className="mt-3 font-heading text-2xl font-bold group-hover:text-primary-700 transition sm:text-3xl">{BLOGS[0].title}</h2>
                <p className="mt-3 text-ink-900/60">{BLOGS[0].excerpt}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-ink-900/40">
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> 5 min read</span>
                  <span>{BLOGS[0].date}</span>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary-700">
                  Read Article <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                </span>
              </div>
            </Link>
          </div>

          {/* All articles */}
          <span className="eyebrow">Recent Articles</span>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BLOGS.map((b) => (
              <Link key={b.slug} href={`/blog/${b.slug}`} className="group overflow-hidden rounded-xl2 border border-gray-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="h-44 bg-gradient-to-br from-primary-100 to-primary-300" />
                <div className="p-5">
                  <span className="eyebrow">{b.category}</span>
                  <h3 className="mt-2 font-heading text-lg font-semibold group-hover:text-primary-700 transition">{b.title}</h3>
                  <p className="mt-2 text-sm text-ink-900/60 line-clamp-2">{b.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-ink-900/40">
                    <span>{b.date}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> 5 min</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-ink-900 py-16 text-white">
        <div className="container-x text-center max-w-2xl mx-auto">
          <span className="eyebrow text-gold-400">Newsletter</span>
          <h2 className="mt-3 text-3xl font-bold">Get Health Tips in Your Inbox</h2>
          <p className="mt-3 text-white/70">Subscribe to our monthly newsletter for expert health advice, hospital updates and wellness tips.</p>
          <form className="mt-6 flex gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email address" className="flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder-white/50 focus:outline-none focus:border-primary-400" />
            <button type="submit" className="rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 shrink-0">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
