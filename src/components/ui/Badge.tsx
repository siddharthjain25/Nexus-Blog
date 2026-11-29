import React from "react";
import { cn } from "../../utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "success" | "warning" | "error" | "primary" | "accent";
}

export const Badge = React.forwardRef<
  HTMLSpanElement,
  BadgeProps
>(({ className, variant = "default", children, ...props }, ref) => {
  const variants = {
    default: "badge badge-neutral",
    secondary: "badge badge-neutral",
    success: "badge badge-success",
    warning: "badge badge-neutral",
    error: "badge badge-error",
    primary: "badge badge-accent",
    accent: "badge badge-accent",
  };

  return (
    <span
      ref={ref}
      className={cn(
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
