import { useState, useEffect } from 'react'

interface WeatherData {
  temperature: number
  weathercode: number
  windspeed: number
  humidity: number
}

function getCondition(code: number): { emoji: string; label: string } {
  if (code === 0) return { emoji: '☀️', label: 'Clear' }
  if (code === 1) return { emoji: '🌤️', label: 'Mainly Clear' }
  if (code === 2) return { emoji: '⛅', label: 'Partly Cloudy' }
  if (code === 3) return { emoji: '☁️', label: 'Overcast' }
  if (code === 45 || code === 48) return { emoji: '🌫️', label: 'Foggy' }
  if (code >= 51 && code <= 55) return { emoji: '🌦️', label: 'Drizzle' }
  if (code >= 61 && code <= 65) return { emoji: '🌧️', label: 'Rain' }
  if (code >= 71 && code <= 75) return { emoji: '❄️', label: 'Snow' }
  if (code >= 80 && code <= 82) return { emoji: '🌦️', label: 'Showers' }
  if (code === 95 || code === 96 || code === 99) return { emoji: '⛈️', label: 'Thunderstorm' }
  return { emoji: '🌡️', label: 'Unknown' }
}

export default function Weather() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)

  async function fetchWeather() {
    try {
      const res = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=33.9204&longitude=-80.3412&current=temperature_2m,weathercode,windspeed_10m,relative_humidity_2m&temperature_unit=fahrenheit&windspeed_unit=mph'
      )
      const json = await res.json() as {
        current: {
          temperature_2m: number
          weathercode: number
          windspeed_10m: number
          relative_humidity_2m: number
        }
      }
      setWeather({
        temperature: Math.round(json.current.temperature_2m),
        weathercode: json.current.weathercode,
        windspeed: Math.round(json.current.windspeed_10m),
        humidity: json.current.relative_humidity_2m,
      })
    } catch {
      // silently fail — return null renders nothing
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void fetchWeather()
    const t = setInterval(() => void fetchWeather(), 30 * 60 * 1000)
    return () => clearInterval(t)
  }, [])

  if (loading) {
    return (
      <div className="bg-black/30 backdrop-blur-sm rounded-2xl px-6 py-4 text-white/40 text-sm">
        Loading weather…
      </div>
    )
  }

  if (!weather) return null

  const { emoji, label } = getCondition(weather.weathercode)

  return (
    <div className="bg-black/30 backdrop-blur-sm rounded-2xl px-6 py-4 text-right min-w-[160px]">
      <div className="text-5xl">{emoji}</div>
      <div className="text-white text-5xl font-light mt-1">{weather.temperature}°F</div>
      <div className="text-white/80 text-lg mt-1">{label}</div>
      <div className="text-white/60 text-sm mt-1">
        {weather.humidity}% humidity · {weather.windspeed} mph
      </div>
      <div className="text-white/50 text-xs mt-1">Sumter, SC</div>
    </div>
  )
}
