import Link from "next/link";
import type { ReactNode } from "react";
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}
export function ActionContent({
  children,
  icon,
}: {
  children: ReactNode;
  icon: string;
}) {
  return (
    <>
      <span className="action-label">{children}</span>
      <span className="action-icon" data-icon={icon} aria-hidden="true">
        <span>{icon}</span>
      </span>
    </>
  );
}
export function Action({
  href,
  children,
  primary = false,
  external = false,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
  external?: boolean;
}) {
  const className = primary ? "action action-primary" : "action";
  const icon = external ? "↗" : href.startsWith("#") ? "↓" : "→";
  const content = <ActionContent icon={icon}>{children}</ActionContent>;
  // Next's Link skips navigation when the hash is unchanged, so repeat clicks wouldn't scroll.
  if (href.startsWith("#"))
    return (
      <a href={href} className={className}>
        {content}
      </a>
    );
  return external ? (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  ) : (
    <Link href={href} prefetch={false} className={className}>
      {content}
    </Link>
  );
}
export function SectionHeading({
  eyebrow,
  children,
  description,
  badge,
  side,
}: {
  eyebrow: string;
  children: ReactNode;
  description?: string;
  badge?: ReactNode;
  side?: ReactNode;
}) {
  return (
    <div className="section-heading" data-reveal>
      <div className="section-heading-top">
        <Eyebrow>{eyebrow}</Eyebrow>
        {badge}
      </div>
      <h2>{children}</h2>
      {(description || side) && (
        <div className="section-side">
          {description && <p className="section-description">{description}</p>}
          {side}
        </div>
      )}
    </div>
  );
}
export function ToolLogo({
  file,
  name = "",
  className = "",
}: {
  file: string;
  name?: string;
  className?: string;
}) {
  return (
    <img
      src={`/logos/${file}`}
      alt={name}
      width={40}
      height={40}
      loading="lazy"
      className={`tool-logo ${className}`}
    />
  );
}
export function Picture({
  name,
  alt,
  priority = false,
  className = "",
  sizes = "(max-width: 700px) 92vw, 50vw",
}: {
  name: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  const portrait = name === "portrait" || name === "laptop";
  return (
    <img
      className={className}
      src={`/images/${name}-960.webp`}
      srcSet={`/images/${name}-480.webp 480w, /images/${name}-960.webp 960w, /images/${name}-1440.webp 1440w`}
      sizes={sizes}
      alt={alt}
      width={portrait ? 1024 : 1440}
      height={portrait ? 1536 : 1000}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
