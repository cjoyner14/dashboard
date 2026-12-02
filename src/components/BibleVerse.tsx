import { verses } from '../data/verses'

function getDayOfYear(d: Date): number {
  const start = new Date(d.getFullYear(), 0, 0)
  const diff = d.getTime() - start.getTime()
  return Math.floor(diff / 86400000)
}

export default function BibleVerse() {
  const idx = Math.floor(getDayOfYear(new Date()) / 7) % verses.length
  const { text, reference } = verses[idx]

  return (
    <div className="max-w-4xl text-center px-8">
      <p className="text-white text-2xl font-light italic leading-relaxed drop-shadow-lg">"{text}"</p>
      <p className="text-white/70 text-xl mt-3 tracking-wide">— {reference}</p>
    </div>
  )
}
