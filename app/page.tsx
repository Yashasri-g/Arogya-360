import Image from "next/image";

export default function Home() {
  return (
    <div className="landing-page min-h-screen text-slate-900">
      <header className="mx-auto max-w-6xl px-6 pt-8 md:px-10">
        <nav className="reveal flex items-center justify-between rounded-full border border-slate-200/70 bg-white/80 px-4 py-3 backdrop-blur md:px-6">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Arogya360 logo"
              width={210}
              height={52}
              priority
              className="h-10 w-auto object-contain md:h-12"
            />
          </div>
          <a
            href="#features"
            className="btn-primary"
          >
            Explore Features
          </a>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 pt-12 md:grid-cols-[1.1fr_0.9fr] md:items-center md:px-10 md:pt-16">
          <div className="reveal">
            <p className="inline-flex rounded-full border border-emerald-300 bg-emerald-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-emerald-900">
              Now Powered by ABHA + ABDM
            </p>
            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-indigo-950 md:text-6xl">
              Arogya360
              <span className="block text-emerald-700">
                Your Personal and Family Health Vault
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Securely store, organise, and share health records anytime,
              anywhere. Built from the ground up to connect seamlessly with
              India&apos;s Ayushman Bharat Digital Mission.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Link your ABHA, upload documents, extract data with OCR, and
              share with consent in one simple, privacy-first platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#features" className="btn-primary">
                Explore Features
              </a>
              <a href="#solution" className="btn-secondary">
                See How It Works
              </a>
            </div>
          </div>

          <div className="relative floaty reveal">
            <div className="absolute -left-6 -top-6 h-28 w-28 rounded-full bg-amber-300/40 blur-2xl" />
            <div className="absolute -bottom-6 -right-6 h-28 w-28 rounded-full bg-emerald-300/40 blur-2xl" />
            <article className="animated-card relative overflow-hidden rounded-3xl border border-white/80 bg-white p-6 shadow-2xl shadow-slate-900/10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                App Preview
              </p>
              <div className="mt-4 grid gap-4">
                <div className="rounded-2xl bg-indigo-950 p-4 text-white">
                  <p className="text-xs uppercase tracking-widest text-emerald-200">
                    Health Dashboard
                  </p>
                  <p className="mt-3 text-2xl font-bold">Family Wellness 82%</p>
                  <p className="mt-2 text-sm text-slate-200">
                    Insights on allergies, medications, and hereditary risks.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 p-4">
                  <p className="text-xs uppercase tracking-widest text-slate-500">
                    ABHA Linked
                  </p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">
                    Connected to ABDM Records
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    Verified identity. Consent-ready sharing with providers.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-6 md:px-10">
          <div className="reveal rounded-3xl border border-rose-200/70 bg-rose-50/60 p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-rose-700">
              The Challenge
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
              Every Indian family still struggles with lost reports, repeated
              tests, forgotten allergies, and scattered medical history.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-700">
              Arogya360 ends that chaos by turning scattered medical papers into
              a secure, lifelong family health legacy.
            </p>
          </div>
        </section>

        <section id="solution" className="mx-auto max-w-6xl px-6 py-10 md:px-10">
          <div className="reveal rounded-3xl border border-emerald-200/80 bg-emerald-50/60 p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-800">
              Our Solution
            </p>
            <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
              A single, secure vault for personal and family health records
              built to work perfectly with ABHA and ABDM.
            </p>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-6 pb-10 md:px-10">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
            Core Features
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <article className="animated-card rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
              <h3 className="text-xl font-bold text-slate-900">Health Profiles</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Dedicated profiles for every family member with complete medical
                details and visibility controls: Private, Family, or Public.
              </p>
            </article>
            <article className="animated-card rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
              <h3 className="text-xl font-bold text-slate-900">Document Vault</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Upload and organise reports, prescriptions, lab results, and
                vaccination records. Auto-categorised with version history.
              </p>
            </article>
            <article className="animated-card rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
              <h3 className="text-xl font-bold text-slate-900">Emergency Card</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Instantly generate a downloadable PDF with critical information
                and a QR code, ready for any urgent situation.
              </p>
            </article>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-10 md:px-10">
          <div className="grid gap-5 md:grid-cols-2">
            <article className="animated-card rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
              <h3 className="text-xl font-bold text-slate-900">
                ABHA (Ayushman Bharat Health Account)
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                ABHA (Ayushman Bharat Health Account) is a unique health ID in
                India that helps citizens connect records across providers in a
                secure, consent-driven manner.
              </p>
            </article>
            <article className="animated-card rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
              <h3 className="text-xl font-bold text-slate-900">
                ABDM (Ayushman Bharat Digital Mission)
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                ABDM (Ayushman Bharat Digital Mission) is India&apos;s digital
                health ecosystem for interoperable data exchange between
                citizens, hospitals, labs, and digital platforms.
              </p>
            </article>
          </div>
          <div className="reveal mt-5 rounded-3xl border border-emerald-200/80 bg-emerald-50/60 p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-800">
              Integration in Arogya360
            </p>
            <p className="mt-3 text-base leading-7 text-slate-700">
              Arogya360 supports ABHA linking, consent-based record access, and
              structured sharing workflows to align with ABDM interoperability
              goals and continuity of care.
            </p>
          </div>
        </section>

        <section id="flow" className="mx-auto max-w-6xl px-6 pb-10 md:px-10">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
            User Flow
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-4">
            <article className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">
                Step 1
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Create Family Health Profiles
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Set up member nodes with blood group, allergies, medications,
                chronic conditions, immunizations, and lifestyle factors.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">
                Step 2
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Upload and Organize Documents
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Upload PDF, JPG, or PNG records and classify them into
                vaccination, prescriptions, lab reports, X-rays, and fitness
                logs.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">
                Step 3
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Assign Roles and Permissions
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Node owners delegate Contributor, Editor, and Reader roles with
                visibility controls: Private, Family Only, or Public.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">
                Step 4
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Export and Consent-Based Sharing
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Generate emergency cards, export ZIP/PDF health bundles, and
                share records securely for consultations and care continuity.
              </p>
            </article>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-12 md:px-10">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
            All Offered Modules
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="animated-card rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
              <h3 className="text-xl font-bold text-slate-900">
                User Module and Health Records
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Health profiles, document repository, emergency card generator,
                role-based access, export bundles, version history, and OCR for
                search and health dashboards.
              </p>
            </article>
            <article className="animated-card rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
              <h3 className="text-xl font-bold text-slate-900">
                Admin Dashboard and Logs
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Role-based admin controls for user management, moderation,
                system usage reports, and audit logs.
              </p>
            </article>
            <article className="animated-card rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
              <h3 className="text-xl font-bold text-slate-900">
                Portal Integration and Consent
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                ABHA integration, ABDM-aligned health portal sync, consent-based
                sharing, and standards-compatible health data support.
              </p>
            </article>
            <article className="animated-card rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
              <h3 className="text-xl font-bold text-slate-900">
                Journals, Alerts, and Insights
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Personal health journal, reminders across channels, summary
                dashboards, hereditary trend visibility, and longitudinal
                medical timelines.
              </p>
            </article>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-20 pt-6 md:px-10">
          <div className="reveal rounded-3xl bg-indigo-950 p-8 text-white md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-300">
              Why Arogya360 Matters
            </p>
            <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-100">
              We are building a simple, reliable bridge between citizens,
              government health portals, and hospitals. When anyone in India
              can instantly and securely share complete health records with full
              consent, we reduce errors, save time, and strengthen the ABDM
              ecosystem.
            </p>
            <p className="mt-4 text-base font-semibold text-emerald-200">
              One ABHA. One lifelong record. Better health for every Indian.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
