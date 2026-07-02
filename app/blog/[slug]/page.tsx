import { notFound } from "next/navigation";
import Link from "next/link";
import { BLOGS } from "@/lib/data";
import { Clock, ArrowLeft, Share2 } from "lucide-react";

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const blog = BLOGS.find((b) => b.slug === params.slug);
  if (!blog) return notFound();
  const related = BLOGS.filter((b) => b.slug !== blog.slug).slice(0, 2);

  return (
    <article className="section-pad">
      <div className="container-x grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-primary-700 hover:underline mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <span className="eyebrow">{blog.category}</span>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{blog.title}</h1>
          <div className="mt-3 flex items-center gap-4 text-sm text-ink-900/50">
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 5 min read</span>
            <span>{blog.date}</span>
            <button className="flex items-center gap-1 hover:text-primary-600 transition"><Share2 className="h-4 w-4" /> Share</button>
          </div>

          <div className="mt-8 aspect-video rounded-xl2 bg-gradient-to-br from-primary-100 to-primary-300" />

          <div className="mt-8 space-y-5 text-ink-900/70 leading-relaxed">
            <p className="text-lg">{blog.excerpt}</p>
            <p>Maintaining good health requires consistent, informed choices backed by medical evidence. Our specialists at JNU Hospital emphasise a proactive approach to wellness — regular checkups, lifestyle modifications and timely medical consultation when symptoms arise.</p>
            <h2 className="text-xl font-bold text-ink-900">Key Recommendations from Our Experts</h2>
            <p>Evidence consistently shows that early detection leads to significantly better health outcomes. The earlier a condition is identified, the more treatment options are available and the better the chances of a full recovery.</p>
            <ul className="space-y-2">
              {["Schedule regular health screenings appropriate for your age and risk profile", "Maintain a balanced diet rich in vegetables, whole grains and lean proteins", "Stay physically active with at least 150 minutes of moderate exercise weekly", "Manage stress through sleep, mindfulness and social connection", "Avoid tobacco, limit alcohol and maintain a healthy weight"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm">
                  <span className="text-primary-600 font-bold mt-0.5">→</span> {item}
                </li>
              ))}
            </ul>
            <p>If you have concerns related to this topic, we encourage you to book a consultation with our specialists at JNU Hospital for personalised guidance based on your health history and risk factors.</p>
          </div>

          <div className="mt-10 rounded-xl2 bg-primary-50/60 p-6">
            <p className="font-semibold">Have questions about your health?</p>
            <p className="mt-1 text-sm text-ink-900/60">Our specialists are available for consultations 6 days a week.</p>
            <Link href="/book-appointment" className="btn-primary mt-4">Book a Consultation</Link>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="rounded-xl2 border border-gray-100 p-6 shadow-sm">
            <h3 className="font-semibold">Related Articles</h3>
            <div className="mt-4 space-y-4">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="block group">
                  <div className="h-28 rounded-lg bg-gradient-to-br from-primary-100 to-primary-200" />
                  <p className="mt-2 text-sm font-medium group-hover:text-primary-700 transition">{r.title}</p>
                  <p className="text-xs text-ink-900/40 mt-1">{r.date}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-xl2 bg-ink-900 text-white p-6">
            <h3 className="font-semibold">Subscribe to Newsletter</h3>
            <p className="mt-2 text-sm text-white/70">Monthly health tips from our experts.</p>
            <input type="email" placeholder="Your email" className="mt-3 w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm placeholder-white/50 focus:outline-none" />
            <button className="mt-2 w-full rounded-lg bg-primary-600 py-2.5 text-sm font-semibold hover:bg-primary-700">Subscribe</button>
          </div>
        </aside>
      </div>
    </article>
  );
}
