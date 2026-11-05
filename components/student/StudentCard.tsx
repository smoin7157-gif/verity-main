import type { ReactNode } from "react";
import { cardClass, cardDescriptionClass, cardTitleClass } from "./styles";

interface StudentCardProps {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  unstyled?: boolean;
}

export function StudentCard({
  title,
  description,
  children,
  className = "",
  unstyled = false,
}: StudentCardProps) {
  return (
    <section className={unstyled ? className : `${cardClass} ${className}`}>
      {title ? (
        <header className="mb-5">
          <h2 className={cardTitleClass}>{title}</h2>
          {description ? <p className={cardDescriptionClass}>{description}</p> : null}
        </header>
      ) : null}
      {children}
    </section>
  );
}
