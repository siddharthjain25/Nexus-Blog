import React from "react";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbsProps {
  items: { label: string; href?: string }[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="flex flex-wrap items-center gap-1 text-xs text-muted" aria-label="Breadcrumb">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          item.href ? (
            <a key={item.label} href={item.href} className="text-link hover:underline">
              {item.label}
            </a>
          ) : (
            <span key={item.label} className="text-primary font-medium">
              {item.label}
            </span>
          )
        )
      })}
      {items.length > 1 && (
        <span className="text-muted">
          {items.map((_, index) => index < items.length - 1 && <ChevronRight key={index} className="w-3 h-3" />)}
        </span>
      )}
    </nav>
  );
};
