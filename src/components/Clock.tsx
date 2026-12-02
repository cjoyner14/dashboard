import { useState, useEffect } from 'react'

export default function Clock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const timeStr = time.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  const dateStr = time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="text-white drop-shadow-2xl">
      <div className="text-8xl leading-none font-extralight tracking-tight">{timeStr}</div>
      <div className="text-2xl font-light mt-2 opacity-80 tracking-wide">{dateStr}</div>
    </div>
  )
}
