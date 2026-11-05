import Link from "next/link";
import { HiringPacketCard } from "@/components/company/HiringPacketCard";
import {
  verityCard,
  verityEyebrow,
  verityHeading,
} from "@/components/admin/verity-styles";

type CompanyShortlistViewProps = {
  roleTitle: string;
  companyName: string;
  companyTagline: string;
  packets: {
    id: string;
    rank: number;
    name: string;
    demoUrl: string;
    repoUrl: string;
    score: number;
    bullets: string[];
  }[];
};

export function CompanyShortlistView({
  roleTitle,
  companyName,
  companyTagline,
  packets,
}: CompanyShortlistViewProps) {
  return (
    <div className="min-h-full bg-[var(--verity-bg)] text-[var(--verity-ink)]">
      <div className="border-b border-[var(--verity-line)]">
        <div className="mx-auto max-w-[720px] px-6 py-10 sm:py-12">
          <p className={verityEyebrow}>Northpeak · confidential shortlist</p>
          <h1 className={`${verityHeading} mt-3`}>{roleTitle}</h1>
          <p className="mt-3 font-ui text-[0.9375rem] text-[var(--verity-muted)]">
            {companyName}
            <span className="text-[var(--verity-line)]"> · </span>
            {companyTagline}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[720px] px-6 pb-16 pt-8">
        <div className={`${verityCard} px-5 py-4 font-ui text-[0.8125rem] leading-relaxed text-[var(--verity-muted)]`}>
          Verity reviewed the cohort and selected{" "}
          <span className="font-medium text-[var(--verity-ink)]">
            {packets.length} candidates
          </span>{" "}
          for your interview pipeline. You see hiring packets only — not the full
          roster, commit counts, or internal rankings beyond this list.
        </div>

        <div className="mt-8 space-y-5">
          {packets.map((packet) => (
            <HiringPacketCard key={packet.id} {...packet} />
          ))}
        </div>

        <footer className="mt-12 border-t border-[var(--verity-line)] pt-8 text-center">
          <p className="font-ui text-[0.75rem] text-[var(--verity-muted)]">
            Questions or scheduling? Reply to your Verity partner.
          </p>
          <Link
            href="/"
            className="mt-3 inline-block font-ui text-[0.75rem] text-[var(--verity-muted)] underline-offset-2 hover:text-[var(--verity-ink)] hover:underline"
          >
            About Verity
          </Link>
        </footer>
      </div>
    </div>
  );
}
