import { useState, useEffect, useRef } from 'react'
import Clock from './components/Clock'
import Weather from './components/Weather'
import BibleVerse from './components/BibleVerse'
import EventsPanel from './components/EventsPanel'

const photoModules = import.meta.glob<string>(
  './assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, query: '?url', import: 'default' }
)
const photos = Object.values(photoModules)

const ROTATE_INTERVAL = 20000
const FADE_DURATION = 1000

export default function App() {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [nextIdx, setNextIdx] = useState(1 % Math.max(photos.length, 1))
  const [fading, setFading] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (photos.length <= 1) return

    const interval = setInterval(() => {
      setFading(true)
      timeoutRef.current = setTimeout(() => {
        setCurrentIdx((prev) => {
          const next = (prev + 1) % photos.length
          setNextIdx((next + 1) % photos.length)
          return next
        })
        setFading(false)
      }, FADE_DURATION)
    }, ROTATE_INTERVAL)

    return () => {
      clearInterval(interval)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const hasPhotos = photos.length > 0

  return (
    <div className="relative w-screen h-screen overflow-hidden select-none">
      {/* Background */}
      {hasPhotos ? (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${photos[currentIdx]})` }}
          />
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${photos[nextIdx]})`,
              opacity: fading ? 1 : 0,
              transition: fading ? `opacity ${FADE_DURATION}ms ease-in-out` : 'none',
            }}
          />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950" />
      )}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/65" />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full p-10">
        {/* Top row */}
        <div className="flex items-start justify-between gap-8">
          <Clock />
          <Weather />
        </div>

        {/* Middle - verse */}
        <div className="flex-1 flex items-center justify-center">
          <BibleVerse />
        </div>

        {/* Bottom - events */}
        <EventsPanel />
      </div>
    </div>
  )
}
