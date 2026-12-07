import type { ReactNode } from 'react';

/** Etiqueta pequeña sobre los títulos de sección. */
export function SectionBadge({ children, className = 'mb-4' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`inline-block px-4 py-1.5 rounded-full bg-brand/10 text-brand dark:text-brand-light text-xs font-bold uppercase tracking-widest ${className}`}
    >
      {children}
    </div>
  );
}

/** Píldora usada en el hero (etiqueta y métricas). */
export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="px-4 py-2 rounded-full border border-brand/10 bg-paper/80 text-brand text-xs font-bold uppercase tracking-wider shadow-sm backdrop-blur-md">
      {children}
    </span>
  );
}
