import Link from "next/link";
import { MarketingNav, MarketingShell } from "@/components/landing/MarketingShell";
import { ProjectBriefCard } from "@/components/landing/ProjectBriefCard";
import { Reveal } from "@/components/landing/Reveal";
import { formatDeadline, getNorthpeakCohort } from "@/components/landing/landing-data";

export function CohortDemoPage() {
  const { company, cohort, enrolledCount, spotsLeft } = getNorthpeakCohort();

  return (
    <MarketingShell>
      <section className="verity-dark pb-16">
        <div
          className="verity-blob verity-blob-float-a"
          style={{
            width: 520,
            height: 520,
            background: "var(--verity-coral)",
            opacity: 0.55,
            right: -80,
            top: 120,
          }}
        />
        <div
          className="verity-blob verity-blob-float-b"
          style={{
            width: 420,
            height: 420,
            background: "var(--verity-blue-blob)",
            opacity: 0.4,
            left: -100,
            top: -80,
          }}
        />
        <div className="verity-stripes verity-stripes-drift" />
        <MarketingNav />

        <div className="verity-w verity-hero-enter pb-4 pt-20">
          <span className="verity-pill-dark verity-pulse-soft">Pilot cohort</span>
          <p className="verity-tag verity-tag-coral mt-6">{company.name}</p>
          <h1 className="verity-h verity-hero-title mt-3.5 max-w-3xl text-[64px] text-[var(--verity-cream)]">
            {cohort.title}
          </h1>
          <p className="mt-5 max-w-xl text-[19px] font-light text-[var(--verity-text-soft)]">
            {company.tagline}
          </p>
        </div>
      </section>

      <section className="verity-w grid gap-8 py-[72px] lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <ProjectBriefCard brief={cohort.brief} />
        </Reveal>

        <Reveal delay={120} className="flex flex-col gap-5">
          <div className="verity-light verity-card-lift verity-meta-card">
            <dl className="space-y-6 text-[15px]">
              <div>
                <dt className="verity-tag">Deadline</dt>
                <dd className="mt-2 font-medium text-[var(--verity-dark)]">
                  {formatDeadline(cohort.deadline)}
                </dd>
              </div>
              <div>
                <dt className="verity-tag">Capacity</dt>
                <dd className="mt-2 font-medium text-[var(--verity-dark)]">
                  {enrolledCount} enrolled · {spotsLeft} spots left
                  <span className="mt-1 block text-[13px] font-normal text-[var(--verity-muted)]">
                    Max {cohort.capacity} builders
                  </span>
                </dd>
              </div>
            </dl>
            <div className="mt-7 flex flex-wrap gap-2">
              {cohort.skills.map((skill) => (
                <span key={skill} className="verity-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <Link href="/s" className="verity-btn verity-btn-coral text-center">
            Join as student →
          </Link>
          <Link
            href="/#cohorts"
            className="text-center text-[15px] text-[var(--verity-muted)] underline-offset-4 hover:underline"
          >
            Back to cohorts
          </Link>
        </Reveal>
      </section>
    </MarketingShell>
  );
}
