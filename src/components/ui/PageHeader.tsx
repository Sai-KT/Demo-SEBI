import type { ReactNode } from "react";

export interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  metaSlot?: ReactNode;
  narrow?: boolean;
}

/** Standard editorial header for internal compliance routes (renders the single page `<h1>`). */
export function PageHeader({
  eyebrow,
  title,
  description,
  metaSlot,
  narrow = false,
}: PageHeaderProps) {
  const containerWidth = narrow ? "max-w-4xl" : "max-w-6xl";

  return (
    <div className="border-b border-slate-200 bg-slate-50 print:bg-white">
      <div
        className={`mx-auto px-4 py-10 sm:px-6 sm:py-12 lg:px-8 ${containerWidth}`}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            {eyebrow ? (
              <p className="mb-2 text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase print:text-slate-700">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              {title}
            </h1>
            {description ? (
              <p className="mt-3 max-w-prose text-base leading-7 text-slate-700">
                {description}
              </p>
            ) : null}
          </div>
          {metaSlot ? <div className="shrink-0">{metaSlot}</div> : null}
        </div>
      </div>
    </div>
  );
}
