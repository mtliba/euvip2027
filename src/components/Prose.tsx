import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Wrapper for long text written in src/content — styles plain h3 / p / ul / table. */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('prose-euvip', className)}>{children}</div>
}

/** Highlighted note with the left accent border (2026 "Registrations open" box). */
export function Callout({ title, children }: { title?: ReactNode; children: ReactNode }) {
  return (
    <div className="border-accent bg-container text-container-foreground mt-8 border-l-4 p-5 shadow-sm md:p-6">
      {title ? <h3 className="text-xl font-extrabold md:text-2xl">{title}</h3> : null}
      <div className="mt-3 text-base leading-relaxed md:text-lg">{children}</div>
    </div>
  )
}
