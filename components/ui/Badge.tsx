import React from "react";

type BadgeVariant = "active" | "deactivated";

const variantClasses: Record<BadgeVariant, string> = {
  active: "bg-emerald-100 text-emerald-700 border-emerald-200",
  deactivated: "bg-slate-100 text-slate-600 border-slate-200",
};

export function Badge({
  variant = "active",
  children,
  className = "",
}: {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${variantClasses[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
