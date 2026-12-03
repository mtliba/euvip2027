import { asset } from '@/lib/site'

/** Photo strip with the page title — the header of every inner page (2026 style). */
export function PageBanner({ title, image, dim = true }: { title: string; image: string; dim?: boolean }) {
  return (
    <section className="mx-auto max-w-7xl md:px-4">
      <div className="bg-primary relative h-56 overflow-hidden shadow-sm sm:h-[208px]">
        {image ? <img src={asset(image)} alt="" className="h-full w-full object-cover" /> : null}
        {dim ? <div className="absolute inset-0 bg-black/45" aria-hidden="true" /> : null}

        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">{title}</h1>
          <div className="mt-3 h-1 w-16 bg-white/90" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
