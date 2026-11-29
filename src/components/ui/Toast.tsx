import React from "react";
import { cn } from "../../utils/cn";

export interface ToastProps {
  id: string;
  title: string;
  description?: string;
  variant?: "success" | "error" | "warning" | "info";
  onClose: () => void;
  duration?: number;
}

const variants = {
  success: {
    bg: "bg-success-subtle",
    border: "border-success/20",
    icon: "text-success",
  },
  error: {
    bg: "bg-error-subtle",
    border: "border-error/20",
    icon: "text-error",
  },
  warning: {
    bg: "bg-warning-subtle",
    border: "border-warning/20",
    icon: "text-warning",
  },
  info: {
    bg: "bg-primary-subtle",
    border: "border-primary/20",
    icon: "text-primary",
  },
};

const icons = {
  success: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>,
  error: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-1.414 1.414L9 10.586 7.707 11.293a1 1 0 01-1.414 1.414l-2-2a1 1 0 011.414-1.414l1.293 1.293 1.293-1.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>,
  warning: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.742-2.98l5.58-9.92zM11 13a1 1 0 11-2 0v2a1 1 0 012 0v-2zm5.49-11.49a1 1 0 010 1.414l-3 3a1 1 0 01-1.414-1.414l3-3a1 1 0 011.414 0z" clipRule="evenodd" /></svg>,
  info: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-1.414 1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>,
};

export const Toast: React.FC<ToastProps> = ({
  id: _id,
  title,
  description,
  variant = "info",
  onClose,
  duration: _duration = 5000,
}) => {
  const { bg, border } = variants[variant];

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 rounded-xl border shadow-lg",
        bg,
        border,
      )}
      role="alert"
    >
      <div className="flex-shrink-0 mt-0.5">{icons[variant]}</div>
      <div className="flex-1">
        <h4 className="text-sm font-bold text-primary">{title}</h4>
        {description && (
          <p className="mt-0.5 text-sm text-muted">{description}</p>
        )}
      </div>
      <button
        onClick={onClose}
        className="flex-shrink-0 p-1.5 rounded hover:bg-active text-muted transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export function useToast() {
  const [toasts, setToasts] = React.useState<ToastProps[]>([]);

  const toast = (props: Omit<ToastProps, "id" | "onClose">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...props, id, onClose: () => removeToast(id) }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const success = (title: string, description?: string) =>
    toast({ title, description, variant: "success" });
  const error = (title: string, description?: string) =>
    toast({ title, description, variant: "error" });
  const warning = (title: string, description?: string) =>
    toast({ title, description, variant: "warning" });
  const info = (title: string, description?: string) =>
    toast({ title, description, variant: "info" });

  return { toast, success, error, warning, info, toasts };
}

export function ToastContainer() {
  const { toasts } = useToast();

  return (
    <div className="fixed top-4 right-4 z-[70] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto animate-in slide-in-from-right-2 duration-200"
        >
          <Toast {...toast} />
        </div>
      ))}
    </div>
  );
}
