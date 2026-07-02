import Link from "next/link";
import { Stethoscope } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <Stethoscope className="h-12 w-12 text-primary-600" />
      <h1 className="mt-4 text-4xl font-bold sm:text-6xl">404</h1>
      <p className="mt-3 max-w-md text-ink-900/60">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
      </p>
      <Link href="/" className="btn-primary mt-6">
        Back to Home
      </Link>
    </section>
  );
}
