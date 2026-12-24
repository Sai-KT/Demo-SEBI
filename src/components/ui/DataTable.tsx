import type { ReactNode } from "react";

export interface DataTableProps {
  /** Required accessible caption describing the regulatory table. */
  caption: string;
  /** Renders the caption visibly when true; otherwise keeps it `sr-only`. */
  captionVisible?: boolean;
  /** Optional minimum table width utility for wide multi-column tables on mobile. */
  minWidthClassName?: string;
  className?: string;
  children: ReactNode;
}

/** Horizontally scrollable, accessible table wrapper for statutory disclosures. */
export function DataTable({
  caption,
  captionVisible = false,
  minWidthClassName = "min-w-full",
  className = "",
  children,
}: DataTableProps) {
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className={`paper-elevation overflow-x-auto rounded-lg border border-slate-200 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${className}`.trim()}
    >
      <table className={`w-full border-collapse text-left ${minWidthClassName}`}>
        <caption
          className={
            captionVisible
              ? "border-b border-slate-200 bg-[#FAF9F6] px-4 py-3 text-left text-sm font-semibold text-slate-900 print:bg-white"
              : "sr-only"
          }
        >
          {caption}
        </caption>
        {children}
      </table>
    </div>
  );
}

export interface DataTableSectionProps {
  children: ReactNode;
  className?: string;
}

export function DataTableHead({
  children,
  className = "",
}: DataTableSectionProps) {
  return (
    <thead
      className={`border-b border-slate-300 bg-[#FAF9F6] text-xs font-semibold tracking-wider text-slate-900 uppercase print:bg-white ${className}`.trim()}
    >
      {children}
    </thead>
  );
}

export function DataTableBody({
  children,
  className = "",
}: DataTableSectionProps) {
  return <tbody className={className}>{children}</tbody>;
}

export interface DataTableRowProps {
  children: ReactNode;
  summary?: boolean;
  className?: string;
}

export function DataTableRow({
  children,
  summary = false,
  className = "",
}: DataTableRowProps) {
  const rowClasses = summary
    ? "border-t-2 border-slate-300 bg-slate-50 font-semibold text-slate-900 print:bg-white"
    : "bg-white transition-colors duration-150 ease-out even:bg-slate-50/50 hover:bg-slate-50/90 print:even:bg-white print:hover:bg-white";

  return (
    <tr className={`print-avoid-break ${rowClasses} ${className}`.trim()}>
      {children}
    </tr>
  );
}

export interface DataTableHeaderCellProps {
  children: ReactNode;
  align?: "left" | "right";
  colSpan?: number;
  rowSpan?: number;
  className?: string;
}

export function DataTableHeaderCell({
  children,
  align = "left",
  colSpan,
  rowSpan,
  className = "",
}: DataTableHeaderCellProps) {
  const alignmentClass = align === "right" ? "text-right" : "text-left";

  return (
    <th
      scope="col"
      colSpan={colSpan}
      rowSpan={rowSpan}
      className={`border-b border-slate-300 px-4 py-3.5 align-bottom ${alignmentClass} ${className}`.trim()}
    >
      {children}
    </th>
  );
}

export interface DataTableCellProps {
  children: ReactNode;
  align?: "left" | "right";
  /** Applies monospace `tabular-nums` right-alignment for regulatory metrics. */
  numeric?: boolean;
  /** Renders as `<th scope="row">` when set to `"row"` for accessible row headers. */
  headerScope?: "row";
  colSpan?: number;
  rowSpan?: number;
  className?: string;
}

export function DataTableCell({
  children,
  align,
  numeric = false,
  headerScope,
  colSpan,
  rowSpan,
  className = "",
}: DataTableCellProps) {
  const resolvedAlign = align ?? (numeric ? "right" : "left");
  const alignmentClass = resolvedAlign === "right" ? "text-right" : "text-left";
  const numericClass = numeric ? "font-mono tabular-nums whitespace-nowrap" : "";
  const baseClass = `border-t border-slate-200 px-4 py-3 text-sm align-top text-slate-700 ${alignmentClass} ${numericClass} ${className}`.trim();

  if (headerScope === "row") {
    return (
      <th
        scope="row"
        colSpan={colSpan}
        rowSpan={rowSpan}
        className={`font-medium text-slate-900 ${baseClass}`}
      >
        {children}
      </th>
    );
  }

  return (
    <td colSpan={colSpan} rowSpan={rowSpan} className={baseClass}>
      {children}
    </td>
  );
}
