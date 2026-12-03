import type { BlockType, ScheduleDay } from '@/lib/types'

const TYPE_STYLES: Record<BlockType, { row: string; accent: string; label: string }> = {
  welcome: { row: 'bg-white', accent: 'text-gray-700', label: 'General' },
  keynote: { row: 'bg-[#ffe2d3]', accent: 'text-[#153d46]', label: 'Keynote' },
  tutorial: { row: 'bg-[#b5d6de]', accent: 'text-[#153d46]', label: 'Tutorial' },
  tour: { row: 'bg-[#ffccb2]', accent: 'text-[#153d46]', label: 'Demo / Exhibition' },
  coffee: { row: 'bg-[#F2F2F2]', accent: 'text-gray-600', label: 'Break' },
  oral: { row: 'bg-[#d0e6ec]', accent: 'text-[#153d46]', label: 'Paper Session' },
  lunch: { row: 'bg-[#F2F2F2]', accent: 'text-gray-600', label: 'Break' },
  poster: { row: 'bg-[#e8dbd4]', accent: 'text-[#1a4a54]', label: 'Poster Session' },
  panel: { row: 'bg-[#a8cdd6]', accent: 'text-[#0e2a31]', label: 'Panel Discussion' },
  social: { row: 'bg-[#fff2eb]', accent: 'text-[#153d46]', label: 'Social Activity' },
  closing: { row: 'bg-[#F2F2F2]', accent: 'text-gray-600', label: 'Closing' },
  free: { row: 'bg-white', accent: 'text-gray-400', label: 'Free Time' },
  student: { row: 'bg-[#f0f8fa]', accent: 'text-[#1a4a54]', label: 'Student Session' },
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function parseTimes(time: string) {
  const matches = time.match(/\d{1,2}:\d{2}/g) ?? ['00:00']
  const start = toMinutes(matches[0])
  const end = toMinutes(matches[matches.length - 1])
  return { start, end: end > start ? end : start + 30 }
}

// One shared timeline across all days so identical clock times line up in the same row.
function buildTimeline(days: ScheduleDay[]) {
  const boundaries = new Set<number>()
  for (const day of days)
    for (const b of day.blocks) {
      const { start, end } = parseTimes(b.time)
      boundaries.add(start)
      boundaries.add(end)
    }
  const sorted = [...boundaries].sort((a, b) => a - b)
  const lineOf = new Map(sorted.map((m, i) => [m, i + 2]))
  const rows = days.map((day) =>
    day.blocks.map((block, i) => {
      const { start, end } = parseTimes(block.time)
      const next = i < day.blocks.length - 1 ? parseTimes(day.blocks[i + 1].time).start : null
      const cappedEnd = next !== null ? Math.min(end, next) : end
      return { block, rowStart: lineOf.get(start)!, rowEnd: lineOf.get(cappedEnd)! }
    }),
  )
  return { rowCount: Math.max(sorted.length - 1, 1), rows }
}

export function Schedule({ days }: { days: ScheduleDay[] }) {
  const timeline = buildTimeline(days)

  return (
    <>
      <div className="overflow-x-auto border border-black/10 shadow-sm">
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${days.length}, minmax(240px, 1fr))`,
            gridTemplateRows: `auto repeat(${timeline.rowCount}, auto)`,
          }}
        >
          {days.map((day, d) => {
            const [y, m, dd] = day.date.split('-')
            return (
              <div
                key={day.date}
                className={`bg-primary text-primary-foreground px-3 py-3 text-center ${d > 0 ? 'border-l border-white/20' : ''}`}
                style={{ gridColumn: d + 1, gridRow: '1 / 2' }}
              >
                <p className="text-sm font-bold tracking-wide uppercase">{day.title}</p>
                <p className="text-primary-foreground/80 text-xs">{`${MONTHS[Number(m) - 1]} ${Number(dd)}, ${y}`}</p>
              </div>
            )
          })}

          {timeline.rows.map((dayRows, d) =>
            dayRows.map(({ block, rowStart, rowEnd }, i) => {
              const style = TYPE_STYLES[block.type]
              const embedded = Boolean(block.heading) && block.layout !== 'split'
              const embeddedBorder = style.accent.replace('text-', 'border-l-')
              return (
                <div
                  key={`${d}-${i}`}
                  className={`${style.row} border-t border-black/10 px-3 py-3 ${d > 0 ? 'border-l' : ''}`}
                  style={{ gridColumn: d + 1, gridRow: `${rowStart} / ${rowEnd}` }}
                >
                  <p
                    className={`mb-1 text-xs whitespace-nowrap ${block.type === 'free' ? 'font-normal text-gray-400' : 'font-bold text-gray-900'}`}
                  >
                    {block.time}
                  </p>
                  {block.heading ? (
                    <p className={`mb-2 text-sm font-bold sm:text-base ${style.accent}`}>{block.heading}</p>
                  ) : null}
                  <div
                    className={
                      block.layout === 'split'
                        ? 'flex h-full items-stretch divide-x divide-black/10'
                        : embedded
                          ? 'space-y-2'
                          : 'space-y-3'
                    }
                  >
                    {block.items.map((item, k) => (
                      <div
                        key={k}
                        className={
                          block.layout === 'split'
                            ? 'flex-1 pr-3 first:pl-0 [&:not(:first-child)]:pl-3'
                            : embedded
                              ? `${embeddedBorder} rounded-r-md border-l-4 bg-white/60 px-2 py-2 shadow-sm`
                              : k > 0
                                ? 'border-t border-black/10 pt-2'
                                : undefined
                        }
                      >
                        <p className={`text-xs sm:text-sm ${style.accent} ${block.type === 'free' ? 'italic' : 'font-bold'}`}>
                          {item.title}
                        </p>
                        {item.subtitle ? <p className="mt-1 text-xs text-gray-900 italic">&ldquo;{item.subtitle}&rdquo;</p> : null}
                        {item.speaker ? <p className="mt-1 text-xs font-semibold text-gray-900">{item.speaker}</p> : null}
                        {item.meta ? <p className="mt-1 text-xs text-gray-700">{item.meta}</p> : null}
                        {item.ids ? (
                          <p className="mt-1 text-xs text-gray-700">
                            <span className="font-semibold">IDs:</span> {item.ids}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              )
            }),
          )}
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-gray-500 lg:hidden">Scroll horizontally to see all days.</p>
    </>
  )
}
