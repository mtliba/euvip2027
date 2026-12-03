import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Full-width band alternating white / light grey, with the 2026 heading + accent bar. */
export function Section({
  id,
  title,
  tone = 'background',
  children,
  className,
  aside,
}: {
  id?: string
  title?: ReactNode
  tone?: 'background' | 'container'
  children: ReactNode
  className?: string
  aside?: ReactNode
}) {
  return (
    <section
      id={id}
      className={cn(
        'text-container-foreground scroll-mt-24',
        tone === 'container' ? 'bg-container' : 'bg-background',
        className,
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-14 md:px-8 md:py-20">
        {title ? (
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading>{title}</SectionHeading>
            {aside}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  )
}

export function SectionHeading({ children, as: Tag = 'h2' }: { children: ReactNode; as?: 'h2' | 'h3' }) {
  return (
    <div>
      <Tag
        className={
          Tag === 'h2'
            ? 'text-3xl font-extrabold tracking-tight md:text-4xl'
            : 'text-2xl font-bold tracking-tight md:text-3xl'
        }
      >
        {children}
      </Tag>
      <div className={cn('bg-accent h-1 w-16 rounded-full', Tag === 'h2' ? 'mt-3' : 'mt-2')} aria-hidden="true" />
    </div>
  )
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mt-8 space-y-5 text-base leading-relaxed opacity-80 md:text-lg', className)}>{children}</div>
}
