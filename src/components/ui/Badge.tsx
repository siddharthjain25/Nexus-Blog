import React from "react";
import { cn } from "../../utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "default"
    | "secondary"
    | "success"
    | "warning"
    | "error"
    | "primary"
    | "accent";
}

export const Badge = React.forwardRef<
  HTMLSpanElement,
  BadgeProps
>(({ className, variant = "default", children, ...props }, ref) => {
  const variants = {
    default: "bg-surface text-text-secondary border border-border",
    secondary: "bg-surface text-text-secondary border border-border",
    success:
      "bg-success-subtle text-success-text border border-success/20",
    warning: "bg-warning-subtle text-warning-text border border-warning/20",
    error: "bg-error-subtle text-error-text border border-error/20",
    primary: "bg-primary-subtle text-primary-text border border-primary/20",
    accent: "bg-accent-subtle text-accent border border-accent/20",
  };

  return (
    <span
      ref={ref}
      className={cn(
        "badge-base",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
});

Badge.displayName = "Badge";
