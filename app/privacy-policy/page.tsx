import PageBanner from "@/components/PageBanner";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner eyebrow="Legal" title="Privacy Policy" />
      <section className="section-pad">
        <div className="container-x max-w-3xl space-y-6 text-sm leading-relaxed text-ink-900/70">
          <p>
            JNU Hospital ("we", "us", "our") is committed to protecting the
            privacy of our patients and website visitors. This Privacy Policy
            explains how we collect, use and safeguard your personal and
            medical information.
          </p>
          <h2 className="text-xl font-bold text-ink-900">Information We Collect</h2>
          <p>
            We may collect personal details such as your name, contact
            information, appointment preferences and medical history when you
            interact with our website, book appointments or visit our hospital.
          </p>
          <h2 className="text-xl font-bold text-ink-900">How We Use Your Information</h2>
          <p>
            Information collected is used solely to provide medical care,
            schedule appointments, process billing and improve our services.
            We do not sell your personal data to third parties.
          </p>
          <h2 className="text-xl font-bold text-ink-900">Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your
            information from unauthorised access, alteration or disclosure.
          </p>
          <h2 className="text-xl font-bold text-ink-900">Contact Us</h2>
          <p>
            For privacy-related queries, please contact us at
            care@jnuhospital.in.
          </p>
        </div>
      </section>
    </>
  );
}
