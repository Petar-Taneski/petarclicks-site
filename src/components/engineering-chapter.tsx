import type { ReactNode } from "react";

export function EngineeringChapter({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="engineering-chapter" data-reveal>
      <span className="chapter-number" aria-hidden="true">
        {number}
      </span>
      <h2>{title}</h2>
      {children && <div className="chapter-extra">{children}</div>}
    </header>
  );
}
