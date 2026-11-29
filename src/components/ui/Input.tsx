import React from "react";
import { cn } from "../../utils/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<
  HTMLInputElement,
  InputProps
>(({ className, label, error, ...props }, ref) => {
  return (
    <div className="space-y-1">
      {label && (
        <label className="label-base">{label}</label>
      )}
      <input
        ref={ref}
        className={cn(
          "input-base",
          error && "border-error focus:ring-error",
          className,
        )}
        {...props}
      />
      {error && (
        <p className="text-xs text-error">{error}</p>
      )}
    </div>
  );
});

Input.displayName = "Input";
