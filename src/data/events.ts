export interface CalendarEvent {
  id: string
  title: string
  date?: string
  time?: string
  endTime?: string
  recurring?: 'daily' | 'weekly' | 'monthly'
  weekday?: number
  monthDay?: number
}

export const events: CalendarEvent[] = [
  { id: 'church', title: 'Church', recurring: 'weekly', weekday: 0, time: '10:30' },
  { id: 'bible-study', title: 'Bible Study', recurring: 'weekly', weekday: 3, time: '19:00' },
  { id: 'ex1', title: 'Doctor Appointment', date: '2026-12-10', time: '14:00' },
  { id: 'ex2', title: 'Christmas', date: '2026-12-25' },
  { id: 'ex3', title: "New Year's Eve", date: '2026-12-31', time: '20:00' },
]
