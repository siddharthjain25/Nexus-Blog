import React from "react";
import { cn } from "../../utils/cn";

export interface AvatarProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  fallback?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export const Avatar = React.forwardRef<
  HTMLImageElement,
  AvatarProps
>(({ className, src, fallback, size = "md", ...props }, ref) => {
  const sizes = {
    sm: "w-6 h-6 text-xs",
    md: "w-8 h-8 text-sm",
    lg: "w-10 h-10 text-base",
    xl: "w-12 h-12 text-lg",
  };

  return (
    <div className={cn("relative flex-shrink-0", className)} {...props}>
      {src ? (
        <img
          ref={ref}
          src={src}
          alt=""
          className={cn(
            "w-full h-full rounded-full object-cover border border-border",
            sizes[size],
          )}
        />
      ) : (
        <div
          ref={ref}
          className={cn(
            "w-full h-full rounded-full border border-border bg-surface flex items-center justify-center text-muted font-semibold",
            sizes[size],
          )}
        >
          {fallback || "?"}
        </div>
      )}
    </div>
  );
});

Avatar.displayName = "Avatar";
