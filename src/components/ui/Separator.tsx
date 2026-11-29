import React from "react";
import { cn } from "../../utils/cn";

export interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}

export const Separator = React.forwardRef<
  HTMLHRElement,
  SeparatorProps
>(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => {
  return (
    <hr
      ref={ref}
      className={cn(
        "border-border",
        orientation === "horizontal" ? "h-[1px] w-full" : "w-[1px] h-full",
        decorative && "border-none bg-border",
        className,
      )}
      {...props}
    />
  );
});

Separator.displayName = "Separator";
