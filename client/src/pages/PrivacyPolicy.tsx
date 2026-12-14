import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LegalPagesLayer } from "@/components/three/PageScenes";

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy - Webimot Data Protection & Privacy"
        description="How Webimot collects, uses and protects your personal information when you visit our website or use our services, and the rights you have under the GDPR."
        keywords="privacy policy, data protection, GDPR, data security, personal information protection, privacy rights, data collection policy, Webimot"
        canonicalUrl="https://webimot.com/privacy-policy"
      />
      <div className="min-h-screen flex flex-col">
        <Navigation />

        <main id="main-content" className="flex-1">
          <section className="relative py-16 md:py-24 overflow-hidden bg-[#020817]">
            <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/25 rounded-full blur-3xl animate-float-orb pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/6 w-[400px] h-[400px] bg-secondary/15 rounded-full blur-3xl animate-float-orb-2 pointer-events-none" />
            <div className="absolute inset-0 neural-grid pointer-events-none" />
            <LegalPagesLayer />
            <div className="container mx-auto px-6 max-w-4xl relative z-10">
              <Breadcrumbs variant="dark" items={[{ label: "Privacy Policy" }]} />
              <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
                Privacy Policy
              </h1>
            </div>
          </section>

          <div className="bg-white py-12 md:py-16">
          <div className="container mx-auto max-w-3xl px-6">

            <div className="text-base leading-relaxed [&_h2]:scroll-mt-24 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_p]:text-slate-600 [&_li]:text-slate-600 [&_strong]:font-semibold [&_strong]:text-slate-800 [&_section]:mb-10">
              <p className="mb-8 inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600">
                Last updated: December 2026
              </p>

              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">1. Introduction</h2>
                <p className="text-muted-foreground mb-4">
                  Webimot ("we," "our," or "us") respects your privacy and is
                  committed to protecting your personal data. This privacy
                  policy explains how we collect, use, disclose, and safeguard
                  your information when you visit our website or use our
                  services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">
                  2. Information We Collect
                </h2>
                <p className="text-muted-foreground mb-4">
                  We may collect the following types of information:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                  <li>
                    <strong>Contact Information:</strong> Name, email address,
                    phone number, company name when you fill out forms or
                    contact us.
                  </li>
                  <li>
                    <strong>Usage Data:</strong> Information about how you use
                    our website, including pages visited, time spent, and
                    interactions.
                  </li>
                  <li>
                    <strong>Device Information:</strong> Browser type, operating
                    system, IP address, and device identifiers.
                  </li>
                  <li>
                    <strong>Communication Data:</strong> Records of
                    correspondence when you contact us via email, WhatsApp, or
                    contact forms.
                  </li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">
                  3. How We Use Your Information
                </h2>
                <p className="text-muted-foreground mb-4">
                  We use collected information to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                  <li>Provide, operate, and maintain our services</li>
                  <li>
                    Respond to your inquiries and provide customer support
                  </li>
                  <li>Send marketing communications (with your consent)</li>
                  <li>
                    Analyze usage patterns to improve our website and services
                  </li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">
                  4. Information Sharing
                </h2>
                <p className="text-muted-foreground mb-4">
                  We do not sell your personal information. We may share your
                  information with:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                  <li>
                    <strong>Service Providers:</strong> Third-party companies
                    that help us operate our business (hosting, analytics, email
                    services).
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> When required by law or
                    to protect our rights.
                  </li>
                  <li>
                    <strong>Business Transfers:</strong> In connection with a
                    merger, acquisition, or sale of assets.
                  </li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">
                  5. Cookies and Tracking
                </h2>
                <p className="text-muted-foreground mb-4">
                  We use cookies and similar tracking technologies to improve
                  your browsing experience, analyze site traffic, and understand
                  user behavior. You can control cookies through your browser
                  settings.
                </p>
                <p className="text-muted-foreground mb-4">
                  We also use Vercel Web Analytics to count page views. It sets
                  no cookies and does not store IP addresses; visits are counted
                  in anonymous, aggregated form only.
                </p>
                <p className="text-muted-foreground mb-4">
                  We also keep our own simple count. When a page opens, our
                  server adds one to that page's total for the day and, at the
                  start of a visit, to the day's totals per country, device type
                  (phone, tablet or computer) and referring website. It sets no
                  cookies, stores nothing in your browser, and saves no IP
                  address or anything else that could identify you.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">6. Data Security</h2>
                <p className="text-muted-foreground mb-4">
                  We implement appropriate technical and organizational measures
                  to protect your personal data against unauthorized access,
                  alteration, disclosure, or destruction. However, no method of
                  transmission over the Internet is 100% secure.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">7. Your Rights</h2>
                <p className="text-muted-foreground mb-4">
                  Depending on your location, you may have the right to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                  <li>Access the personal data we hold about you</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Object to processing of your data</li>
                  <li>Request data portability</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">
                  8. Data Retention
                </h2>
                <p className="text-muted-foreground mb-4">
                  We retain your personal data only for as long as necessary to
                  fulfill the purposes for which it was collected, including to
                  satisfy legal, accounting, or reporting requirements.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">
                  9. International Transfers
                </h2>
                <p className="text-muted-foreground mb-4">
                  Your information may be transferred to and processed in
                  countries other than your country of residence. We ensure
                  appropriate safeguards are in place for such transfers.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">
                  10. Changes to This Policy
                </h2>
                <p className="text-muted-foreground mb-4">
                  We may update this privacy policy from time to time. We will
                  notify you of any material changes by posting the new policy
                  on this page and updating the "Last updated" date.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">11. Contact Us</h2>
                <p className="text-muted-foreground mb-4">
                  If you have any questions about this privacy policy or our
                  data practices, please contact us at:
                </p>
                <p className="text-muted-foreground">
                  Email: webimot.info@gmail.com
                  <br />
                  Based in: Amsterdam, Netherlands
                </p>
              </section>
            </div>
          </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
