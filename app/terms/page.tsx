import PageBanner from "@/components/PageBanner";

export default function TermsPage() {
  return (
    <>
      <PageBanner eyebrow="Legal" title="Terms & Conditions" />
      <section className="section-pad">
        <div className="container-x max-w-3xl space-y-6 text-sm leading-relaxed text-ink-900/70">
          <p>
            By accessing and using the JNU Hospital website, you agree to be
            bound by the following terms and conditions.
          </p>
          <h2 className="text-xl font-bold text-ink-900">Use of Website</h2>
          <p>
            This website is intended to provide general information about our
            hospital, services and doctors. It is not a substitute for
            professional medical advice, diagnosis or treatment.
          </p>
          <h2 className="text-xl font-bold text-ink-900">Appointments</h2>
          <p>
            Appointments booked through this website are subject to
            confirmation by our hospital staff and may be rescheduled based on
            doctor availability.
          </p>
          <h2 className="text-xl font-bold text-ink-900">Limitation of Liability</h2>
          <p>
            JNU Hospital shall not be liable for any damages arising from the
            use of, or inability to use, this website or its content.
          </p>
          <h2 className="text-xl font-bold text-ink-900">Changes to Terms</h2>
          <p>
            We reserve the right to update these terms at any time without
            prior notice. Continued use of the website constitutes acceptance
            of the updated terms.
          </p>
        </div>
      </section>
    </>
  );
}
