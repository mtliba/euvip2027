import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="text-container-foreground mx-auto max-w-7xl px-6 py-24">
      <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Page not found</h1>
      <div className="bg-accent mt-3 h-1 w-16 rounded-full" aria-hidden="true" />
      <p className="mt-8 text-lg opacity-80">
        This page does not exist. Go back to the{' '}
        <Link href="/" className="font-bold underline">
          home page
        </Link>
        .
      </p>
    </section>
  )
}
