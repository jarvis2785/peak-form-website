import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Peakform",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted mb-12">Last Updated: 26 November 2026</p>

        <div className="space-y-10 text-foreground/90 leading-relaxed">
          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              Operator &amp; Data Controller/Fiduciary
            </h2>
            <p>
              Peakform is operated by Dhanil Shah, a sole proprietor trading as
              Peak Form (&ldquo;Peak Form&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;,
              &ldquo;our&rdquo;), based in Mumbai, India. For applicable data
              protection laws (including the India DPDP Act and GDPR), Peak Form
              is the data controller/fiduciary.
            </p>
            <p className="mt-2">
              Contact &amp; Grievances: Dhanil Shah &ndash;{" "}
              <a
                href="mailto:peakform.dhanil@gmail.com"
                className="text-accent-bright hover:underline"
              >
                peakform.dhanil@gmail.com
              </a>{" "}
              &ndash; Mumbai, India.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              1. Data We Collect
            </h2>
            <p>
              We collect only what you enter into the App, what your coach
              provisions, or what you authorize via connected integrations. We
              never buy personal data from third parties.
            </p>
            <ul className="mt-3 list-disc list-inside space-y-1 text-foreground/80">
              <li>
                <strong>Account Data:</strong> Email address (login credential),
                hashed password (managed by Firebase Auth), and unique database
                user ID.
              </li>
              <li>
                <strong>Profile &amp; Contact Data:</strong> Full name, optional
                nickname, phone number, height, stated age, gender, and fitness
                targets.
              </li>
              <li>
                <strong>Health &amp; Fitness Data:</strong> Bodyweight, body
                measurements, workout logs (exercises, sets, reps, loads,
                timestamps), training programmes, nutritional intake entries with
                macro values, active supplements, and voluntary
                injury/limitation disclosures.
              </li>
              <li>
                <strong>WHOOP Wearable Metrics:</strong> Daily recovery score,
                strain, sleep performance and duration, resting heart rate,
                heart rate variability, and step count synced via official WHOOP
                APIs when you connect your WHOOP account via OAuth to monitor
                physiological recovery.
              </li>
              <li>
                <strong>Content You Write:</strong> Free-text meal descriptions,
                workout notes, and training remarks.
              </li>
              <li>
                <strong>Zero Tracking SDKs:</strong> The App does not read Apple
                Health, HealthKit, or device GPS location, and never accesses
                contacts, photos, or advertising IDs.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              2. How We Use Your Data
            </h2>
            <p>
              We use your data solely to deliver the service, calculate
              caloric/macro targets, show your progress history, and display
              analytics to your assigned Peak Form coach. We do not use your
              data for advertising, marketing, or commercial profiling.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              3. Who Can See Your Data
            </h2>
            <p>Your data is strictly restricted to:</p>
            <ul className="mt-3 list-disc list-inside space-y-1 text-foreground/80">
              <li>
                <strong>You:</strong> Full access to everything in your account.
              </li>
              <li>
                <strong>Authorized coaching team:</strong> Can view training
                logs, nutrition, measurements and linked WHOOP data to provide
                coaching.
              </li>
              <li>
                <strong>Google LLC (Cloud Firestore &amp; Firebase Auth):</strong>{" "}
                Cloud database storage and secure authentication.
              </li>
              <li>
                <strong>Google LLC (Gemini API):</strong> Receives meal
                descriptions or training and nutrition details after you allow
                sharing for the relevant AI feature.
              </li>
              <li>
                <strong>Vercel Inc.:</strong> Secure serverless API gateway
                hosting backend proxy endpoints.
              </li>
              <li>
                <strong>WHOOP, Inc.:</strong> Wearable metrics platform
                providing physiological data when authorized by you via OAuth.
              </li>
              <li>
                <strong>Nobody Else:</strong> Zero third-party monetization,
                zero data brokers, zero advertising networks, zero use-based
                data mining.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              4. AI Processing
            </h2>
            <p>
              Peakform sends meal descriptions to Google Gemini when you
              explicitly allow a meal estimate. For coach training and diet
              drafts, Peakform sends relevant athletic details, including goals,
              measurements, dietary needs and coach instructions, only if you
              enable coach AI assistance.
            </p>
            <ul className="mt-3 list-disc list-inside space-y-1 text-foreground/80">
              <li>
                <strong>Coach Assistance:</strong> Coaches may utilize
                AI-assisted drafting to structure initial training routines and
                nutrition meal templates. All AI drafts are reviewed, calibrated,
                and finalized by your human coach.
              </li>
              <li>
                <strong>Data minimization:</strong> Peakform excludes account
                names, emails and IDs from structured AI prompts. Avoid entering
                identifiers in free text.
              </li>
              <li>
                <strong>AI permission:</strong> Approve sharing before each meal
                estimate. You can enable or withdraw permission for future coach
                drafts in Settings.
              </li>
              <li>
                <strong>Athletic Estimates:</strong> AI outputs are approximate
                athletic suggestions, not medical advice, and your human coach
                remains responsible for your programme.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              5. Legal Basis for Processing (GDPR / UK GDPR)
            </h2>
            <p>
              Health and fitness data is processed under explicit consent (GDPR
              Article 9(2)(a)). Account administration is processed for
              performance of contract (Article 6(1)(b)). You may withdraw AI
              consent at any time via the toggle in Settings or contact us via
              email.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              6. Storage &amp; International Transfers
            </h2>
            <p>
              Data is hosted on Google Cloud infrastructure. Our operations and
              coaches are based in India. For EEA/UK users, cross-border
              transfers are safeguarded by the European Commission&rsquo;s
              Standard Contractual Clauses (SCCs) and UK Addendum.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              7. Data Retention
            </h2>
            <p>
              Your records are maintained while your account is active to
              display your long-term athletic history. Separately, system
              processing logs (traffic data) are retained for 1 year as required
              of data fiduciaries under Indian law, then permanently erased.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              8. Account &amp; Data Deletion
            </h2>
            <p>
              You can permanently delete your account at any time directly in
              the App&rsquo;s settings.
            </p>
            <ul className="mt-3 list-disc list-inside space-y-1 text-foreground/80">
              <li>
                <strong>Immediate Live Purge:</strong> All account credentials,
                contact information (full name, email, phone number, optional
                nickname), demographic profile (height, stated age, gender),
                body metrics (bodyweight, target weight, body measurements),
                health &amp; training data (workout logs, training programmes,
                active supplements, voluntary injury/limitation disclosures,
                dietary preferences, allergies, nutritional intake records), and
                coach access are permanently erased immediately from our live
                database.
              </li>
              <li>
                <strong>WHOOP disconnection:</strong> Stops new syncs and
                removes the authorization credential stored by Peakform.
                Previously imported metrics remain in your history until you
                delete your Peakform account.
              </li>
              <li>
                <strong>Encrypted Backups:</strong> Overwritten and purged
                within 30 days.
              </li>
              <li>
                <strong>Email Requests:</strong> You may also email{" "}
                <a
                  href="mailto:peakform.dhanil@gmail.com"
                  className="text-accent-bright hover:underline"
                >
                  peakform.dhanil@gmail.com
                </a>
                ; deletion requests are fulfilled within 30 days.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              9. Your Rights &amp; Grievance Redressal
            </h2>
            <p>
              You have the right to access, export, correct, delete, or restrict
              your data. For any questions or grievances, contact Dhanil Shah at{" "}
              <a
                href="mailto:peakform.dhanil@gmail.com"
                className="text-accent-bright hover:underline"
              >
                peakform.dhanil@gmail.com
              </a>
              . We respond within 30 days and resolve matters within 90 days.
              You also hold the right to lodge a complaint with the Data
              Protection Board of India or your local supervisory authority.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              10. Security
            </h2>
            <p>
              All data is encrypted in transit and at rest. Account data is
              isolated via Cloud Firestore security rules. Passwords are never
              stored in readable form, and access is restricted to authorized
              personnel.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              11. Age Eligibility (18+)
            </h2>
            <p>
              Peakform is strictly for adults 18 and over. We do not knowingly
              collect personal data from anyone under 18. Any accounts
              identified as belonging to minors are immediately purged.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold mb-2">
              12. Policy Changes
            </h2>
            <p>
              Material updates to this policy will be announced directly within
              the App before taking effect, with re-consent requested where
              mandated by law.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
