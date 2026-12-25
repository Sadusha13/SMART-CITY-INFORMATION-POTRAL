'use client'

import { useState, useEffect } from 'react'
import { Cloud, CloudRain, Sun, Wind, Droplets, Eye, Sunrise, Sunset, Thermometer, MapPin, RefreshCw } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'

interface CityWeather {
  city: string
  lat: number
  lon: number
  temperature: number
  condition: string
  feels_like: number
  humidity: number
  wind_speed: number
  visibility: number
  pressure: number
  sunrise: string
  sunset: string
  uv_index: number
  weatherCode: number
}

interface HourlyItem {
  time: string
  temp: number
  weatherCode: number
}

interface DailyItem {
  day: string
  high: number
  low: number
  condition: string
  weatherCode: number
  precipitation: number
}

const initialSriLankaWeather: CityWeather[] = [
  {
    city: 'Colombo',
    lat: 6.9271,
    lon: 79.8612,
    temperature: 31,
    condition: 'Partly Cloudy',
    feels_like: 34,
    humidity: 70,
    wind_speed: 15,
    visibility: 10,
    pressure: 1013,
    sunrise: '6:05 AM',
    sunset: '6:20 PM',
    uv_index: 8,
    weatherCode: 2,
  },
  {
    city: 'Kandy',
    lat: 7.2906,
    lon: 80.6337,
    temperature: 27,
    condition: 'Moderate Rain',
    feels_like: 28,
    humidity: 80,
    wind_speed: 10,
    visibility: 8,
    pressure: 1015,
    sunrise: '6:10 AM',
    sunset: '6:25 PM',
    uv_index: 5,
    weatherCode: 63,
  },
  {
    city: 'Galle',
    lat: 6.0535,
    lon: 80.221,
    temperature: 30,
    condition: 'Clear Sky',
    feels_like: 33,
    humidity: 75,
    wind_speed: 12,
    visibility: 12,
    pressure: 1012,
    sunrise: '6:08 AM',
    sunset: '6:22 PM',
    uv_index: 9,
    weatherCode: 0,
  },
  {
    city: 'Jaffna',
    lat: 9.6615,
    lon: 80.0255,
    temperature: 32,
    condition: 'Clear Sky',
    feels_like: 35,
    humidity: 65,
    wind_speed: 18,
    visibility: 15,
    pressure: 1011,
    sunrise: '6:12 AM',
    sunset: '6:28 PM',
    uv_index: 10,
    weatherCode: 0,
  },
  {
    city: 'Anuradhapura',
    lat: 8.3114,
    lon: 80.4037,
    temperature: 34,
    condition: 'Clear Sky',
    feels_like: 37,
    humidity: 60,
    wind_speed: 20,
    visibility: 14,
    pressure: 1010,
    sunrise: '6:15 AM',
    sunset: '6:30 PM',
    uv_index: 11,
    weatherCode: 0,
  },
]

const fallbackHourly: HourlyItem[] = [
  { time: '12 PM', temp: 31, weatherCode: 2 },
  { time: '1 PM', temp: 32, weatherCode: 0 },
  { time: '2 PM', temp: 33, weatherCode: 0 },
  { time: '3 PM', temp: 34, weatherCode: 0 },
  { time: '4 PM', temp: 33, weatherCode: 2 },
  { time: '5 PM', temp: 32, weatherCode: 2 },
  { time: '6 PM', temp: 30, weatherCode: 2 },
  { time: '7 PM', temp: 29, weatherCode: 2 },
]

const fallbackDaily: DailyItem[] = [
  { day: 'Today', high: 31, low: 26, condition: 'Partly Cloudy', weatherCode: 2, precipitation: 20 },
  { day: 'Tomorrow', high: 32, low: 27, condition: 'Clear Sky', weatherCode: 0, precipitation: 5 },
  { day: 'Day 3', high: 30, low: 25, condition: 'Moderate Rain', weatherCode: 63, precipitation: 80 },
  { day: 'Day 4', high: 29, low: 24, condition: 'Overcast', weatherCode: 3, precipitation: 30 },
  { day: 'Day 5', high: 31, low: 26, condition: 'Partly Cloudy', weatherCode: 2, precipitation: 15 },
  { day: 'Day 6', high: 33, low: 27, condition: 'Clear Sky', weatherCode: 0, precipitation: 10 },
  { day: 'Day 7', high: 34, low: 28, condition: 'Clear Sky', weatherCode: 0, precipitation: 5 },
]

function codeToLabel(code: number): string {
  if (code === 0) return 'Clear Sky'
  if (code === 1) return 'Mainly Clear'
  if (code === 2) return 'Partly Cloudy'
  if (code === 3) return 'Overcast'
  if (code >= 45 && code <= 48) return 'Fog'
  if (code >= 51 && code <= 67) return 'Rainy'
  if (code >= 80 && code <= 99) return 'Showers / Storm'
  return 'Partly Cloudy'
}

function WeatherIcon({ code, className }: { code: number; className?: string }) {
  if (code === 0 || code === 1) return <Sun className={className} />
  if (code >= 51) return <CloudRain className={className} />
  return <Cloud className={className} />
}

function getUvInfo(uv: number): { label: string; variant: 'success' | 'warning' | 'danger' | 'info' } {
  if (uv <= 2) return { label: 'Low', variant: 'success' }
  if (uv <= 5) return { label: 'Moderate', variant: 'info' }
  if (uv <= 7) return { label: 'High', variant: 'warning' }
  if (uv <= 10) return { label: 'Very High', variant: 'danger' }
  return { label: 'Extreme', variant: 'danger' }
}

function formatClock(isoString: string): string {
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return isoString
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

function formatHour(isoString: string): string {
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return isoString
  return date.toLocaleTimeString('en-US', { hour: 'numeric' })
}

export default function WeatherPage() {
  const [selectedCityName, setSelectedCityName] = useState(initialSriLankaWeather[0].city)
  const fallbackCity = initialSriLankaWeather.find((c) => c.city === selectedCityName) ?? initialSriLankaWeather[0]

  const [currentWeather, setCurrentWeather] = useState<CityWeather>(fallbackCity)
  const [hourlyForecast, setHourlyForecast] = useState<HourlyItem[]>(fallbackHourly)
  const [dailyForecast, setDailyForecast] = useState<DailyItem[]>(fallbackDaily)
  const [isLive, setIsLive] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const cityMeta = initialSriLankaWeather.find((c) => c.city === selectedCityName) ?? initialSriLankaWeather[0]
    setCurrentWeather(cityMeta)
    setIsLive(false)

    const controller = new AbortController()
    setLoading(true)

    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${cityMeta.lat}&longitude=${cityMeta.lon}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,wind_speed_10m` +
      `&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max` +
      `&timezone=Asia%2FColombo&forecast_days=7`

    fetch(url, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error('Weather fetch failed')
        return r.json()
      })
      .then((data) => {
        if (controller.signal.aborted) return

        if (data.current) {
          const code = Number(data.current.weather_code ?? cityMeta.weatherCode)
          setCurrentWeather({
            ...cityMeta,
            temperature: Math.round(data.current.temperature_2m),
            feels_like: Math.round(data.current.apparent_temperature),
            humidity: Math.round(data.current.relative_humidity_2m),
            wind_speed: Math.round(data.current.wind_speed_10m),
            pressure: Math.round(data.current.surface_pressure ?? cityMeta.pressure),
            weatherCode: code,
            condition: codeToLabel(code),
            sunrise: data.daily?.sunrise?.[0] ? formatClock(data.daily.sunrise[0]) : cityMeta.sunrise,
            sunset: data.daily?.sunset?.[0] ? formatClock(data.daily.sunset[0]) : cityMeta.sunset,
            uv_index: Math.round(data.daily?.uv_index_max?.[0] ?? cityMeta.uv_index),
          })
        }

        if (Array.isArray(data.hourly?.time)) {
          const nowHour = new Date().getHours()
          const nextHours: HourlyItem[] = data.hourly.time
            .slice(nowHour, nowHour + 8)
            .map((t: string, idx: number) => ({
              time: formatHour(t),
              temp: Math.round(data.hourly.temperature_2m[nowHour + idx]),
              weatherCode: Number(data.hourly.weather_code[nowHour + idx] ?? 0),
            }))
          if (nextHours.length > 0) setHourlyForecast(nextHours)
        }

        if (Array.isArray(data.daily?.time)) {
          const days: DailyItem[] = data.daily.time.map((t: string, idx: number) => {
            const d = new Date(t + 'T00:00:00')
            const label =
              idx === 0
                ? 'Today'
                : idx === 1
                  ? 'Tomorrow'
                  : d.toLocaleDateString('en-US', { weekday: 'short' })
            const code = Number(data.daily.weather_code[idx] ?? 0)
            return {
              day: label,
              high: Math.round(data.daily.temperature_2m_max[idx]),
              low: Math.round(data.daily.temperature_2m_min[idx]),
              condition: codeToLabel(code),
              weatherCode: code,
              precipitation: Math.round(data.daily.precipitation_probability_max?.[idx] ?? 0),
            }
          })
          if (days.length > 0) setDailyForecast(days)
        }

        setIsLive(true)
      })
      .catch(() => {
        // Keep fallback city data cleanly when offline or rate-limited
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [selectedCityName])

  const uvInfo = getUvInfo(currentWeather.uv_index)

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header & City Selector */}
        <div className="mb-8 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                Weather Information
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Current conditions and 7-day forecast for major Sri Lankan cities
              </p>
            </div>
            <Badge variant={isLive ? 'success' : 'default'} className="flex items-center gap-1.5">
              {loading && <RefreshCw className="h-3 w-3 animate-spin" />}
              {isLive ? 'Live Open-Meteo Data' : 'Cached Forecast'}
            </Badge>
          </div>

          <div className="flex flex-wrap gap-2">
            {initialSriLankaWeather.map((city) => (
              <button
                key={city.city}
                type="button"
                onClick={() => setSelectedCityName(city.city)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCityName === city.city
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <MapPin className="h-4 w-4" />
                {city.city}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Current Weather - Large Card */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-to-br from-blue-500 to-cyan-400 dark:from-blue-700 dark:to-cyan-600 text-white border-0">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white text-2xl mb-1">
                      Current Weather — {currentWeather.city}
                    </CardTitle>
                    <CardDescription className="text-blue-100">
                      {currentWeather.city}, Sri Lanka • {isLive ? 'Updated live' : 'Standard summary'}
                    </CardDescription>
                  </div>
                  <WeatherIcon code={currentWeather.weatherCode} className="h-16 w-16 text-white/80" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <div className="text-7xl font-bold mb-2">
                      {currentWeather.temperature}°C
                    </div>
                    <div className="text-2xl text-blue-100">
                      {currentWeather.condition}
                    </div>
                    <div className="text-lg text-blue-100 mt-1">
                      Feels like {currentWeather.feels_like}°C
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="h-4 w-4" />
                      <span className="text-sm text-blue-100">Humidity</span>
                    </div>
                    <div className="text-2xl font-semibold">{currentWeather.humidity}%</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Wind className="h-4 w-4" />
                      <span className="text-sm text-blue-100">Wind</span>
                    </div>
                    <div className="text-2xl font-semibold">{currentWeather.wind_speed} km/h</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Eye className="h-4 w-4" />
                      <span className="text-sm text-blue-100">Visibility</span>
                    </div>
                    <div className="text-2xl font-semibold">{currentWeather.visibility} km</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Thermometer className="h-4 w-4" />
                      <span className="text-sm text-blue-100">Pressure</span>
                    </div>
                    <div className="text-2xl font-semibold">{currentWeather.pressure} hPa</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hourly Forecast */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Hourly Forecast</CardTitle>
                <CardDescription>Temperature outlook for {currentWeather.city}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {hourlyForecast.map((hour, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center min-w-[80px] p-3 rounded-lg bg-gray-50 dark:bg-gray-800"
                    >
                      <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {hour.time}
                      </div>
                      <WeatherIcon code={hour.weatherCode} className="h-8 w-8 text-blue-600 dark:text-blue-400 mb-2" />
                      <div className="text-lg font-semibold text-gray-900 dark:text-white">
                        {hour.temp}°
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Sun Times</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20">
                  <div className="flex items-center gap-3">
                    <Sunrise className="h-5 w-5 text-orange-600" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Sunrise
                    </span>
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {currentWeather.sunrise}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                  <div className="flex items-center gap-3">
                    <Sunset className="h-5 w-5 text-purple-600" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Sunset
                    </span>
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {currentWeather.sunset}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>UV Index</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                    {currentWeather.uv_index}
                  </div>
                  <Badge variant={uvInfo.variant}>{uvInfo.label}</Badge>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                    {currentWeather.uv_index >= 6
                      ? 'Sunscreen and shade strongly recommended between 10 AM - 4 PM'
                      : 'Moderate sun exposure; wear sunglasses during midday'}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* 7-Day Forecast */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>7-Day Forecast</CardTitle>
            <CardDescription>Extended weather outlook for {currentWeather.city}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
              {dailyForecast.map((day, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="font-semibold text-gray-900 dark:text-white mb-3">
                    {day.day}
                  </div>
                  <WeatherIcon code={day.weatherCode} className="h-10 w-10 text-blue-600 dark:text-blue-400 mb-3" />
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-2 text-center">
                    {day.condition}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {day.high}°
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {day.low}°
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400">
                    <Droplets className="h-3 w-3" />
                    {day.precipitation}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
