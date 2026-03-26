import React from "react";

export function PageHeader({
  title,
  subtitle,
  className = "",
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <header className={className}>
      <h1 className="text-2xl font-semibold text-primary">{title}</h1>
      {subtitle ? (
        <p className="mt-1 text-sm leading-relaxed text-secondary">{subtitle}</p>
      ) : null}
    </header>
  );
}
