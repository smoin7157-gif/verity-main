import Link from "next/link";

type BrandLogoProps = {
  size?: "nav" | "footer";
  /** Play the premium intro shine (nav on load) */
  shine?: boolean;
};

const letters = ["V", "e", "r", "i", "t", "y"] as const;

export function BrandLogo({ size = "nav", shine = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={`verity-logo ${size === "nav" ? "verity-logo-nav" : "verity-logo-footer"} ${
        shine ? "verity-logo-shine" : ""
      }`}
      aria-label="Verity home"
    >
      <span className="verity-logo-word" aria-hidden>
        {letters.map((letter, i) => (
          <span
            key={`${letter}-${i}`}
            className="verity-logo-letter"
            style={{ ["--i" as string]: i }}
          >
            {letter}
          </span>
        ))}
        <span className="verity-logo-dot" style={{ ["--i" as string]: letters.length }}>
          .
        </span>
      </span>
      <span className="verity-logo-sheen" aria-hidden />
    </Link>
  );
}
