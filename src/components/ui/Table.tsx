import React from "react";
import { cn } from "../../utils/cn";

export type TableProps = React.HTMLAttributes<HTMLTableElement>;

export const Table = React.forwardRef<
  HTMLTableElement,
  TableProps
>(({ className, children, ...props }, ref) => {
  return (
    <div className="overflow-x-auto">
      <table
        ref={ref}
        className={cn("w-full border-collapse text-left", className)}
        {...props}
      >
        {children}
      </table>
    </div>
  );
});

Table.displayName = "Table";

export type TableHeaderProps =
  React.HTMLAttributes<HTMLTableSectionElement>;

export const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  TableHeaderProps
>(({ className, children, ...props }, ref) => {
  return (
    <thead
      ref={ref}
      className={cn(className)}
      {...props}
    >
      {children}
    </thead>
  );
});

TableHeader.displayName = "TableHeader";

export type TableBodyProps =
  React.HTMLAttributes<HTMLTableSectionElement>;

export const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  TableBodyProps
>(({ className, children, ...props }, ref) => {
  return (
    <tbody
      ref={ref}
      className={cn(className)}
      {...props}
    >
      {children}
    </tbody>
  );
});

TableBody.displayName = "TableBody";

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  hoverable?: boolean;
}

export const TableRow = React.forwardRef<
  HTMLTableRowElement,
  TableRowProps
>(({ className, hoverable = true, children, ...props }, ref) => {
  return (
    <tr
      ref={ref}
      className={cn(
        hoverable && "hover:bg-surface-hover transition-colors",
        className,
      )}
      {...props}
    >
      {children}
    </tr>
  );
});

TableRow.displayName = "TableRow";

export type TableHeadProps = React.HTMLAttributes<HTMLTableCellElement>;

export const TableHead = React.forwardRef<
  HTMLTableCellElement,
  TableHeadProps
>(({ className, children, ...props }, ref) => {
  return (
    <th
      ref={ref}
      className={cn(
        "px-4 py-3.5 text-xs font-bold text-muted uppercase tracking-wider",
        className,
      )}
      {...props}
    >
      {children}
    </th>
  );
});

TableHead.displayName = "TableHead";

export type TableCellProps = React.HTMLAttributes<HTMLTableCellElement>;

export const TableCell = React.forwardRef<
  HTMLTableCellElement,
  TableCellProps
>(({ className, children, ...props }, ref) => {
  return (
    <td
      ref={ref}
      className={cn("px-4 py-3.5 text-sm text-body border-t border-border", className)}
      {...props}
    >
      {children}
    </td>
  );
});

TableCell.displayName = "TableCell";
