import Link from "next/link";
import { HeroFeed } from "@/components/landing/HeroFeed";
import { MarketingNav, MarketingShell } from "@/components/landing/MarketingShell";
import { Reveal } from "@/components/landing/Reveal";
import { ScorePanel } from "@/components/landing/ScorePanel";
import {
  formatDeadline,
  getNorthpeakCohort,
  showcaseCohorts,
} from "@/components/landing/landing-data";

const steps = [
  { n: "01", title: "Pick a cohort", body: "See the company, skills and timeline." },
  { n: "02", title: "Read the brief", body: "Know exactly what to build." },
  { n: "03", title: "Build your way", body: "Any editor, any AI agent." },
  { n: "04", title: "Get scored daily", body: "The best builder gets the offer." },
];

const metrics = [
  { title: "Scored every day", body: "Instant AI feedback" },
  { title: "No GitHub linking", body: "Commits report themselves" },
  { title: "Real startup briefs", body: "Not toy projects" },
  { title: "Top builder gets the offer", body: "Proof over résumé" },
];

export function LandingPage() {
  const { company, cohort, spotsLeft } = getNorthpeakCohort();

  return (
    <MarketingShell>
      {/* Hero */}
      <section className="verity-dark pb-10">
        <div
          className="verity-blob verity-blob-float-a"
          style={{
            width: 620,
            height: 620,
            background: "var(--verity-coral)",
            opacity: 0.8,
            right: -60,
            top: 260,
          }}
        />
        <div
          className="verity-blob verity-blob-float-b"
          style={{
            width: 560,
            height: 560,
            background: "var(--verity-blue-blob)",
            opacity: 0.45,
            left: -140,
            top: -120,
          }}
        />
        <div
          className="verity-blob verity-blob-float-c"
          style={{
            width: 420,
            height: 420,
            background: "var(--verity-blue-soft)",
            opacity: 0.4,
            left: "35%",
            bottom: -120,
          }}
        />
        <div className="verity-stripes verity-stripes-drift" />

        <MarketingNav />

        <div className="verity-w verity-two pb-[72px] pt-24">
          <div className="verity-hero-enter">
            <span className="verity-pill-dark verity-pulse-soft mb-7 inline-block">
              Cohorts open now
            </span>
            <h1 className="verity-h verity-hero-title mt-[22px] text-[84px] text-[var(--verity-cream)]">
              Build it.
              <br />
              Prove it.
              <br />
              Get hired.
            </h1>
            <p className="mb-10 mt-7 max-w-[470px] text-[19px] font-light text-[var(--verity-text-soft)]">
              Join a cohort, build a real project for a real startup, and get scored daily on what
              you actually ship.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link href="/#cohorts" className="verity-btn verity-btn-coral">
                Browse cohorts →
              </Link>
              <Link href="/#companies" className="verity-btn verity-btn-glass">
                Hire from Verity
              </Link>
            </div>
          </div>

          <div className="verity-hero-enter-delay">
            <HeroFeed />
          </div>
        </div>

        <div className="verity-w verity-g4 border-t border-white/18 pt-9 text-[14px] text-[var(--verity-text-dim)]">
          {metrics.map((item, i) => (
            <Reveal key={item.title} delay={200 + i * 90}>
              <div className="font-medium text-[var(--verity-cream)]">{item.title}</div>
              {item.body}
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-[110px]">
        <div className="verity-w">
          <Reveal>
            <div className="verity-tag">How it works</div>
            <h2 className="verity-h mb-14 mt-3.5 max-w-[620px] text-[54px]">
              From curious to hired in four steps
            </h2>
          </Reveal>
          <div className="verity-g4">
            {steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 90} className="verity-step">
                <span className="verity-step-rule" aria-hidden>
                  <span className="verity-step-rule-fill" />
                </span>
                <div className="font-mono-ui text-[14px] text-[var(--verity-muted)]">{step.n}</div>
                <h3 className="verity-h my-2.5 text-[26px] font-normal">{step.title}</h3>
                <p className="m-0 text-[var(--verity-muted)]">{step.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cohorts */}
      <section id="cohorts" className="pb-[110px]">
        <div className="verity-w">
          <Reveal>
            <div className="verity-tag">Open cohorts</div>
            <h2 className="verity-h mb-14 mt-3.5 text-[54px]">Real projects. Real deadlines.</h2>
          </Reveal>
          <div className="verity-g3">
            <Reveal delay={40}>
              <Link
                href="/cohorts/demo"
                className="verity-light verity-card-lift block h-full no-underline"
              >
                <span className="verity-pill">Deadline {formatDeadline(cohort.deadline)}</span>
                <h3 className="verity-h my-[22px] mb-2.5 text-[28px] font-normal text-[var(--verity-dark)]">
                  {company.name}
                </h3>
                <p className="mb-[18px] mt-0 text-[var(--verity-muted)]">
                  {cohort.title}. {cohort.brief}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cohort.skills.map((skill) => (
                    <span key={skill} className="verity-pill">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="mt-6 font-medium text-[var(--verity-dark)]">
                  Pilot · {spotsLeft} spots left
                </div>
              </Link>
            </Reveal>

            {showcaseCohorts.map((card, i) => (
              <Reveal key={card.id} delay={100 + i * 90}>
                <div className={card.featured ? "verity-card-dark h-full" : "verity-light verity-card-lift h-full"}>
                  <span className={card.featured ? "verity-pill-dark" : "verity-pill"}>
                    {card.starts}
                  </span>
                  <h3
                    className={`verity-h my-[22px] mb-2.5 text-[28px] font-normal ${
                      card.featured ? "text-[var(--verity-cream)]" : "text-[var(--verity-dark)]"
                    }`}
                  >
                    {card.company}
                  </h3>
                  <p
                    className={`mb-[18px] mt-0 ${
                      card.featured ? "text-[var(--verity-text-dim)]" : "text-[var(--verity-muted)]"
                    }`}
                  >
                    {card.brief}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {card.skills.map((skill) => (
                      <span
                        key={skill}
                        className={card.featured ? "verity-pill-dark" : "verity-pill"}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`mt-6 font-medium ${
                      card.featured ? "text-[var(--verity-coral-soft)]" : "text-[var(--verity-dark)]"
                    }`}
                  >
                    {card.meta}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={80} className="mt-10">
            <Link href="/cohorts/demo" className="verity-btn verity-btn-line">
              View all cohorts
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Scoring */}
      <section id="scoring" className="verity-dark py-[110px]">
        <div
          className="verity-blob verity-blob-float-a"
          style={{
            width: 520,
            height: 520,
            background: "var(--verity-coral)",
            opacity: 0.55,
            left: -100,
            bottom: -200,
          }}
        />
        <div
          className="verity-blob verity-blob-float-b"
          style={{
            width: 480,
            height: 480,
            background: "var(--verity-blue-blob)",
            opacity: 0.4,
            right: -80,
            top: -160,
          }}
        />
        <div className="verity-stripes verity-stripes-drift" />
        <div className="verity-w verity-two">
          <Reveal>
            <div className="verity-tag verity-tag-coral">Fair scoring</div>
            <h2 className="verity-h mb-6 mt-3.5 text-[54px]">
              Scored on the work, not the résumé.
            </h2>
            <p className="mb-3.5 mt-0 text-[19px] font-light text-[var(--verity-text-soft)]">
              Every commit is read against the project brief and the skills the company needs. You
              see your score the moment you commit, with a note on how to improve.
            </p>
            <p className="m-0 font-medium text-[var(--verity-coral-soft)]">
              No GitHub linking. Your commits report themselves.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ScorePanel />
          </Reveal>
        </div>
      </section>

      {/* Companies + closing CTA — continuous, no cream band */}
      <section id="companies" className="pt-[110px]">
        <div className="verity-w pb-14">
          <Reveal>
            <div className="verity-light verity-card-lift p-16" style={{ background: "var(--verity-card)" }}>
              <div className="verity-two">
                <div>
                  <div className="verity-tag">For companies</div>
                  <h2 className="verity-h mt-3.5 text-[48px]">
                    Post a project. Watch a cohort build it. Hire the best.
                  </h2>
                </div>
                <div>
                  <div className="mb-8 flex flex-col gap-4 text-[var(--verity-ink-soft)]">
                    <div className="flex gap-3.5">
                      <span className="text-[var(--verity-coral)]">●</span>
                      <span>You define the project and the skills you need</span>
                    </div>
                    <div className="flex gap-3.5">
                      <span className="text-[var(--verity-coral)]">●</span>
                      <span>You see scored progress every day</span>
                    </div>
                    <div className="flex gap-3.5">
                      <span className="text-[var(--verity-coral)]">●</span>
                      <span>You hire a builder you have already watched ship</span>
                    </div>
                  </div>
                  <Link href="/c" className="verity-btn verity-btn-coral">
                    Post a project →
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="verity-dark px-0 pb-[88px] pt-[88px] text-center">
          <div
            className="verity-blob verity-blob-float-a"
            style={{
              width: 640,
              height: 640,
              background: "var(--verity-coral)",
              opacity: 0.6,
              left: "50%",
              marginLeft: -320,
              top: 40,
            }}
          />
          <div
            className="verity-blob verity-blob-float-b"
            style={{
              width: 480,
              height: 480,
              background: "var(--verity-blue-blob)",
              opacity: 0.4,
              left: -100,
              top: -100,
            }}
          />
          <div className="verity-stripes verity-stripes-drift" />
          <div className="verity-w relative z-[2]">
            <Reveal>
              <h2 className="verity-h mx-auto mb-9 max-w-[700px] text-[64px]">
                Ready to build something real?
              </h2>
              <Link href="/#cohorts" className="verity-btn verity-btn-coral">
                Browse cohorts →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
