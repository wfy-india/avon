import Link from "next/link";

export default function TermsOfServicePage() {
  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Terms & Conditions
          </h1>
          <p className="mt-4 text-sm font-semibold text-[#3EB489]">
            Effective Date: June 10, 2026
          </p>
        </div>

        <div className="space-y-9 text-slate-700">
          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">1. Acceptance of Terms</h2>
            <p className="mt-3 leading-relaxed">
              By accessing and using this website, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use this website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">2. About Us</h2>
            <p className="mt-3 leading-relaxed">
              This website is owned and operated by <strong>AVON REMEDIES PRIVATE LIMITED</strong>.
            </p>
            <p className="mt-4 leading-relaxed">
              The website is intended to provide information about our pharmaceutical distribution business, products, services, and business opportunities.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">3. Website Use</h2>
            <p className="mt-3 leading-relaxed">
              You agree to use this website only for lawful purposes and in a manner that does not:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe upon the rights of others</li>
              <li>Disrupt or interfere with the operation of the website</li>
              <li>Attempt unauthorized access to any part of the website</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">4. Product and Information Disclaimer</h2>
            <p className="mt-3 leading-relaxed">
              The information provided on this website is for general informational and business purposes only.
            </p>
            <p className="mt-4 leading-relaxed">
              While we strive to keep information accurate and up to date, AVON REMEDIES PRIVATE LIMITED makes no warranties or guarantees regarding the completeness, accuracy, reliability, or availability of any information on this website.
            </p>
            <p className="mt-4 leading-relaxed">
              Nothing on this website should be considered medical advice, diagnosis, or treatment. Users should consult qualified healthcare professionals for medical guidance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">5. Intellectual Property</h2>
            <p className="mt-3 leading-relaxed">
              All content on this website, including text, graphics, logos, images, designs, and other materials, is the property of AVON REMEDIES PRIVATE LIMITED unless otherwise stated.
            </p>
            <p className="mt-4 leading-relaxed">
              Unauthorized copying, reproduction, distribution, or use of website content is prohibited without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">6. Third-Party Links</h2>
            <p className="mt-3 leading-relaxed">
              This website may contain links to third-party websites for convenience and informational purposes.
            </p>
            <p className="mt-4 leading-relaxed">
              AVON REMEDIES PRIVATE LIMITED does not control and is not responsible for the content, policies, or practices of any third-party websites.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">7. Limitation of Liability</h2>
            <p className="mt-3 leading-relaxed">
              To the fullest extent permitted by law, AVON REMEDIES PRIVATE LIMITED shall not be liable for any direct, indirect, incidental, consequential, or special damages arising from:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Use of this website</li>
              <li>Inability to access the website</li>
              <li>Reliance on information provided on the website</li>
              <li>Technical interruptions or website errors</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">8. Privacy</h2>
            <p className="mt-3 leading-relaxed">
              Your use of this website is also governed by our Privacy Policy. By using this website, you acknowledge and agree to the collection and use of information as described in the Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">9. Modifications</h2>
            <p className="mt-3 leading-relaxed">
              AVON REMEDIES PRIVATE LIMITED reserves the right to modify, update, or discontinue any part of the website or these Terms & Conditions at any time without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">10. Governing Law</h2>
            <p className="mt-3 leading-relaxed">
              These Terms & Conditions shall be governed by and interpreted in accordance with the laws of India.
            </p>
            <p className="mt-4 leading-relaxed">
              Any disputes arising from the use of this website shall be subject to the jurisdiction of the competent courts in India.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-slate-900">11. Contact Information</h2>
            <p className="mt-3 leading-relaxed">
              For any questions regarding these Terms & Conditions, please contact:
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
        </div>
      </div>
    </section>
  );
}
