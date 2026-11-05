import Link from "next/link";
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/landing/BrandLogo";
import { MouseGlow } from "@/components/landing/MouseGlow";

type MarketingShellProps = {
  children: ReactNode;
};

export function MarketingShell({ children }: MarketingShellProps) {
  return (
    <div data-marketing-page className="verity-page relative min-h-screen">
      <MouseGlow />
      {children}

      <footer className="verity-dark border-t border-white/12 py-7 mt-0">
        <div className="verity-w flex flex-wrap items-center justify-between gap-3 text-[15px] text-[var(--verity-text-dim)]">
          <BrandLogo size="footer" />
          <span>© Verity. Build first, get hired second.</span>
          <div className="flex flex-wrap gap-4 text-[14px]">
            <Link href="/s" className="hover:text-[var(--verity-cream)]">
              Student
            </Link>
            <Link href="/admin" className="hover:text-[var(--verity-cream)]">
              Admin
            </Link>
            <Link href="/c" className="hover:text-[var(--verity-cream)]">
              Company
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function MarketingNav() {
  return (
    <div className="verity-w verity-nav-enter flex items-center justify-between pt-7">
      <BrandLogo size="nav" shine />
      <nav className="verity-glass verity-nav-pill flex items-center gap-[30px] rounded-full px-7 py-3">
        <a
          href="/#how"
          className="verity-nav-link text-[15px] text-[var(--verity-cream)] no-underline"
        >
          How it works
        </a>
        <a
          href="/#cohorts"
          className="verity-nav-link text-[15px] text-[var(--verity-cream)] no-underline"
        >
          Cohorts
        </a>
        <a
          href="/#scoring"
          className="verity-nav-link text-[15px] text-[var(--verity-cream)] no-underline"
        >
          Scoring
        </a>
        <a
          href="/#companies"
          className="verity-nav-link text-[15px] text-[var(--verity-cream)] no-underline"
        >
          For companies
        </a>
        <Link href="/s" className="text-[15px] font-semibold text-[var(--verity-cream)] no-underline">
          Log in
        </Link>
      </nav>
    </div>
  );
}
