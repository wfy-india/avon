import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm font-semibold text-[#3EB489]">
            Last Updated: June 10, 2026
          </p>
        </div>

        <div className="space-y-9 text-slate-700">
          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">Introduction</h2>
            <p className="mt-3 leading-relaxed">
              Welcome to <strong>AVON REMEDIES PRIVATE LIMITED</strong>. We respect your privacy and are committed to protecting the information you provide through our website. This Privacy Policy explains what information we collect, how we use it, and how we protect it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">Information We Collect</h2>
            <p className="mt-3 leading-relaxed">
              When you submit an enquiry through our website, we may collect the following information:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Name</li>
              <li>Phone Number</li>
              <li>State</li>
              <li>City</li>
              <li>Message or enquiry details</li>
            </ul>
            <p className="mt-4 leading-relaxed">
              You provide this information voluntarily when contacting us through our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">How We Use Your Information</h2>
            <p className="mt-3 leading-relaxed">
              The information collected may be used for the following purposes:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Responding to your enquiries and requests</li>
              <li>Providing information about our products and services</li>
              <li>Communicating with customers, distributors, pharmacies, hospitals, healthcare organizations, and business partners</li>
              <li>Processing business-related requests and follow-ups</li>
              <li>Improving customer support and service quality</li>
              <li>Complying with applicable legal and regulatory requirements</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">Information Sharing</h2>
            <p className="mt-3 leading-relaxed">
              AVON REMEDIES PRIVATE LIMITED does not sell, rent, or trade personal information to third parties.
            </p>
            <p className="mt-4 leading-relaxed">We may disclose information only when:</p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Required by law or government authorities</li>
              <li>Necessary to protect our legal rights</li>
              <li>Required for legitimate business operations through authorized service providers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">Data Security</h2>
            <p className="mt-3 leading-relaxed">
              We take reasonable measures to protect the information submitted through our website against unauthorized access, disclosure, alteration, or misuse. While we strive to protect your information, no method of internet transmission is completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">Data Retention</h2>
            <p className="mt-3 leading-relaxed">
              We retain submitted information only for as long as necessary to respond to enquiries, maintain business records, comply with legal obligations, and support our business operations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">Pharmaceutical Information Disclaimer</h2>
            <p className="mt-3 leading-relaxed">
              The information available on this website is provided for general informational and business purposes only. Nothing on this website should be considered medical advice, diagnosis, or treatment. Users should consult qualified healthcare professionals regarding medical concerns.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">Third-Party Links</h2>
            <p className="mt-3 leading-relaxed">
              Our website may contain links to third-party websites for your convenience. AVON REMEDIES PRIVATE LIMITED is not responsible for the content, privacy practices, or policies of such external websites.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">Changes to This Privacy Policy</h2>
            <p className="mt-3 leading-relaxed">
              We reserve the right to modify this Privacy Policy at any time. Any updates will be posted on this page with a revised effective date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">Contact Us</h2>
            <p className="mt-3 leading-relaxed">
              If you have any questions regarding this Privacy Policy or the handling of your information, please contact us:
            </p>
            <div className="mt-4 space-y-1 leading-relaxed">
              <p>
                <strong>AVON REMEDIES PRIVATE LIMITED</strong>
              </p>
              <p>Phone: +91 91217 60899</p>
              <p>
                Email:{" "}
                <Link href="mailto:avonremedies2022@gmail.com" className="font-semibold text-[#3EB489] hover:underline">
                  avonremedies2022@gmail.com
                </Link>
              </p>
            </div>
          </section>

          <p className="border-t border-slate-200 pt-6 leading-relaxed">
            By using this website and submitting information through our enquiry forms, you consent to the collection and use of information as described in this Privacy Policy.
          </p>
        </div>
      </div>
    </section>
  );
}
