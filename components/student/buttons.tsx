import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const primaryClass =
  "verity-btn verity-btn-coral inline-flex items-center justify-center !px-6 !py-3 text-[0.875rem]";

const secondaryClass =
  "verity-btn verity-btn-line inline-flex items-center justify-center !px-6 !py-3 text-[0.875rem]";

const ghostLinkClass =
  "inline-flex font-ui text-[0.8125rem] font-medium text-[var(--verity-muted)] transition hover:text-[var(--verity-coral)]";

export function PrimaryButton(props: ComponentProps<"button">) {
  const { className = "", ...rest } = props;
  return <button type="button" className={`${primaryClass} ${className}`} {...rest} />;
}

export function PrimaryLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${primaryClass} ${className}`}>
      {children}
    </Link>
  );
}

export function SecondaryLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${secondaryClass} ${className}`}>
      {children}
    </Link>
  );
}

export function GhostLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${ghostLinkClass} ${className}`}>
      {children}
    </Link>
  );
}

export function SubmitButton(props: ComponentProps<"button">) {
  const { className = "", ...rest } = props;
  return <button type="submit" className={`${primaryClass} ${className}`} {...rest} />;
}
