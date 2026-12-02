import { events, type CalendarEvent } from '../data/events'

function toDateStr(d: Date): string {
  return d.toISOString().split('T')[0]!
}

function getEventsForDate(date: Date): CalendarEvent[] {
  const dateStr = toDateStr(date)
  const weekday = date.getDay()
  const monthDay = date.getDate()

  const matched = events.filter((e) => {
    if (e.date) return e.date === dateStr
    if (e.recurring === 'weekly') return e.weekday === weekday
    if (e.recurring === 'monthly') return e.monthDay === monthDay
    if (e.recurring === 'daily') return true
    return false
  })

  return matched.sort((a, b) => {
    if (!a.time && !b.time) return 0
    if (!a.time) return 1
    if (!b.time) return -1
    return a.time.localeCompare(b.time)
  })
}

function formatTime(time?: string): string {
  if (!time) return 'All day'
  const [hourStr, minuteStr] = time.split(':')
  const hour = parseInt(hourStr ?? '0', 10)
  const minute = minuteStr ?? '00'
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const h = hour % 12 || 12
  return `${h}:${minute} ${ampm}`
}

interface DayColumnProps {
  label: string
  items: CalendarEvent[]
}

function DayColumn({ label, items }: DayColumnProps) {
  return (
    <div className="bg-black/25 backdrop-blur-sm rounded-2xl px-5 py-4 min-w-[200px]">
      <div className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-3">{label}</div>
      {items.map((e) => (
        <div key={e.id} className="flex items-baseline gap-3 mb-2">
          <span className="text-white/60 text-sm w-20 shrink-0">{formatTime(e.time)}</span>
          <span className="text-white font-medium">{e.title}</span>
        </div>
      ))}
    </div>
  )
}

export default function EventsPanel() {
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(today.getDate() + 1)

  const todayEvents = getEventsForDate(today)
  const tomorrowEvents = getEventsForDate(tomorrow)

  if (todayEvents.length === 0 && tomorrowEvents.length === 0) return null

  return (
    <div className="flex gap-4">
      {todayEvents.length > 0 && <DayColumn label="Today" items={todayEvents} />}
      {tomorrowEvents.length > 0 && <DayColumn label="Tomorrow" items={tomorrowEvents} />}
    </div>
  )
}
