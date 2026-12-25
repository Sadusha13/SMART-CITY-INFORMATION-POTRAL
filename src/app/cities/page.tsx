'use client'

import { useState, useCallback, useEffect, useRef, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { Search, MapPin, Globe, Thermometer, Wind, Droplets, Eye, X, ExternalLink } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

interface CityResult {
  place_id: number
  display_name: string
  lat: string
  lon: string
  address: {
    city?: string
    town?: string
    village?: string
    municipality?: string
    state?: string
    country?: string
    country_code?: string
  }
  type: string
}

interface WeatherData {
  current?: {
    temperature_2m: number
    relative_humidity_2m: number
    wind_speed_10m: number
    weather_code: number
    apparent_temperature: number
  }
}

interface CountryData {
  name: { common: string; official: string }
  capital?: string[]
  population?: number
  languages?: { [key: string]: string }
  currencies?: { [key: string]: { name: string; symbol?: string } }
  region: string
  subregion?: string
  flags: { svg: string; alt?: string }
  timezones?: string[]
  area?: number
}

const weatherCodeToDescription: { [key: number]: string } = {
  0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
  45: 'Fog', 48: 'Icy Fog',
  51: 'Light Drizzle', 53: 'Moderate Drizzle', 55: 'Dense Drizzle',
  61: 'Slight Rain', 63: 'Moderate Rain', 65: 'Heavy Rain',
  71: 'Slight Snow', 73: 'Moderate Snow', 75: 'Heavy Snow',
  80: 'Slight Showers', 81: 'Moderate Showers', 82: 'Violent Showers',
  95: 'Thunderstorm', 96: 'Thunderstorm with Hail', 99: 'Thunderstorm with Heavy Hail',
}

const weatherCodeToEmoji: { [key: number]: string } = {
  0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️',
  45: '🌫️', 48: '🌫️',
  51: '🌦️', 53: '🌦️', 55: '🌧️',
  61: '🌧️', 63: '🌧️', 65: '🌧️',
  71: '❄️', 73: '❄️', 75: '❄️',
  80: '🌦️', 81: '🌧️', 82: '⛈️',
  95: '⛈️', 96: '⛈️', 99: '⛈️',
}

const suggestedCities = [
  { name: 'London', emoji: '🇬🇧' },
  { name: 'Tokyo', emoji: '🇯🇵' },
  { name: 'New York', emoji: '🇺🇸' },
  { name: 'Dubai', emoji: '🇦🇪' },
  { name: 'Paris', emoji: '🇫🇷' },
  { name: 'Sydney', emoji: '🇦🇺' },
  { name: 'Singapore', emoji: '🇸🇬' },
  { name: 'Cairo', emoji: '🇪🇬' },
  { name: 'Mumbai', emoji: '🇮🇳' },
  { name: 'São Paulo', emoji: '🇧🇷' },
  { name: 'Lagos', emoji: '🇳🇬' },
  { name: 'Colombo', emoji: '🇱🇰' },
]

function getCityLabel(city: CityResult): string {
  return (
    city.address?.city ||
    city.address?.town ||
    city.address?.municipality ||
    city.address?.village ||
    city.display_name.split(',')[0]
  )
}

function formatCoordinates(latStr: string, lonStr: string, decimals = 4): string {
  const lat = parseFloat(latStr)
  const lon = parseFloat(lonStr)
  if (Number.isNaN(lat) || Number.isNaN(lon)) return '—'
  const latDir = lat >= 0 ? 'N' : 'S'
  const lonDir = lon >= 0 ? 'E' : 'W'
  return `${Math.abs(lat).toFixed(decimals)}° ${latDir}, ${Math.abs(lon).toFixed(decimals)}° ${lonDir}`
}

function CitiesContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const urlQuery = searchParams.get('q') ?? ''

  const [query, setQuery] = useState(urlQuery)
  const [results, setResults] = useState<CityResult[]>([])
  const [selectedCity, setSelectedCity] = useState<CityResult | null>(null)
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [country, setCountry] = useState<CountryData | null>(null)
  const [loading, setLoading] = useState(false)
  const [detailLoading, setDetailLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [error, setError] = useState('')

  const searchAbortRef = useRef<AbortController | null>(null)
  const detailAbortRef = useRef<AbortController | null>(null)

  const searchCities = useCallback(async (overrideQuery?: string) => {
    const q = (overrideQuery ?? query).trim()
    if (!q) return
    if (overrideQuery !== undefined) setQuery(overrideQuery)

    searchAbortRef.current?.abort()
    detailAbortRef.current?.abort()
    const controller = new AbortController()
    searchAbortRef.current = controller

    setLoading(true)
    setSearched(true)
    setSelectedCity(null)
    setWeather(null)
    setCountry(null)
    setError('')

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&addressdetails=1&limit=10`,
        {
          headers: { 'Accept-Language': 'en' },
          signal: controller.signal,
        }
      )
      if (!res.ok) {
        throw new Error(`Search failed with status ${res.status}`)
      }
      const data: CityResult[] = await res.json()
      if (controller.signal.aborted) return

      const cityTypes = ['city', 'town', 'village', 'municipality', 'suburb', 'administrative']
      const filtered = data.filter(
        (r) =>
          cityTypes.some((t) => r.type?.includes(t) || r.display_name?.toLowerCase().includes(t)) ||
          data.length < 3
      )
      setResults(filtered.length > 0 ? filtered : data)
    } catch (err) {
      if ((err as Error).name === 'AbortError') return
      setError('Failed to fetch cities. Please check your connection or try again shortly.')
      setResults([])
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false)
      }
    }
  }, [query])

  useEffect(() => {
    if (urlQuery.trim()) {
      searchCities(urlQuery)
    }
    // Only re-run when URL ?q= parameter changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlQuery])

  useEffect(() => {
    return () => {
      searchAbortRef.current?.abort()
      detailAbortRef.current?.abort()
    }
  }, [])

  const selectCity = useCallback(async (city: CityResult) => {
    detailAbortRef.current?.abort()
    const controller = new AbortController()
    detailAbortRef.current = controller

    setSelectedCity(city)
    setDetailLoading(true)
    setWeather(null)
    setCountry(null)

    await Promise.allSettled([
      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(city.lat)}&longitude=${encodeURIComponent(city.lon)}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature&timezone=auto`,
        { signal: controller.signal }
      )
        .then((r) => {
          if (!r.ok) throw new Error('Weather error')
          return r.json()
        })
        .then((d: WeatherData) => {
          if (!controller.signal.aborted) setWeather(d)
        })
        .catch(() => {}),

      city.address?.country_code
        ? fetch(
            `https://restcountries.com/v3.1/alpha/${encodeURIComponent(city.address.country_code)}`,
            { signal: controller.signal }
          )
            .then((r) => {
              if (!r.ok) throw new Error('Country error')
              return r.json()
            })
            .then((d: CountryData[]) => {
              if (!controller.signal.aborted && Array.isArray(d) && d.length > 0) {
                setCountry(d[0])
              }
            })
            .catch(() => {})
        : Promise.resolve(),
    ])

    if (!controller.signal.aborted) {
      setDetailLoading(false)
    }
  }, [])

  const clearSearch = () => {
    searchAbortRef.current?.abort()
    detailAbortRef.current?.abort()
    setQuery('')
    setResults([])
    setSearched(false)
    setSelectedCity(null)
    setWeather(null)
    setCountry(null)
    setError('')
    setLoading(false)
    if (urlQuery) {
      router.replace('/cities')
    }
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Page Header */}
        <div className="text-center mb-10 animate-fade-in">
          <Badge variant="info" className="mb-4">Global City Explorer</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Explore Any City{' '}
            <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              in the World
            </span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Search any city worldwide to instantly get real-time weather, country details, location coordinates, and more.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              searchCities()
            }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any city — London, Tokyo, Cairo, Sydney..."
                aria-label="City name"
                className="w-full pl-12 pr-10 py-4 text-base border-2 border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all shadow-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                  aria-label="Clear search"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
            <Button type="submit" size="lg" disabled={loading || !query.trim()}>
              {loading ? 'Searching...' : 'Search'}
            </Button>
          </form>
          {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        </div>

        {/* Suggested Cities */}
        {!searched && (
          <div className="mb-10">
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-4 font-medium uppercase tracking-wide">
              Popular Cities
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {suggestedCities.map((c) => (
                <button
                  type="button"
                  key={c.name}
                  onClick={() => searchCities(c.name)}
                  className="p-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-700 dark:hover:text-primary-300 transition-all text-sm font-medium"
                >
                  {c.emoji} {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results Layout */}
        {searched && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Search Results List */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary-600" />
                    Results
                    {results.length > 0 && <Badge variant="info">{results.length}</Badge>}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="space-y-3">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="h-14 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />
                      ))}
                    </div>
                  ) : results.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-4xl mb-3">🔍</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        No cities found for &ldquo;<strong>{query}</strong>&rdquo;. Try a different spelling.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {results.map((city) => (
                        <button
                          type="button"
                          key={city.place_id}
                          onClick={() => selectCity(city)}
                          className={`w-full text-left p-3 rounded-lg border transition-all ${
                            selectedCity?.place_id === city.place_id
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-sm'
                              : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                          }`}
                        >
                          <p className="font-medium text-sm text-gray-900 dark:text-white truncate">
                            {getCityLabel(city)}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                            {[city.address?.state, city.address?.country].filter(Boolean).join(', ')}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* City Detail Panel */}
            <div className="lg:col-span-2 space-y-6">
              {!selectedCity ? (
                <div className="h-64 flex items-center justify-center rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700">
                  <div className="text-center text-gray-500 dark:text-gray-400">
                    <MapPin className="h-10 w-10 mx-auto mb-3 opacity-40" />
                    <p className="font-medium">Select a city from the results</p>
                    <p className="text-sm mt-1 opacity-70">to view detailed information</p>
                  </div>
                </div>
              ) : (
                <>
                  {/* City Header Card */}
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between flex-wrap gap-4">
                        <div>
                          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                            {getCityLabel(selectedCity)}
                          </h2>
                          <p className="text-gray-500 dark:text-gray-400 mt-1 text-lg">
                            {[selectedCity.address?.state, selectedCity.address?.country].filter(Boolean).join(', ')}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-gray-500 dark:text-gray-400">
                            <span className="flex items-center gap-1.5">
                              <MapPin className="h-4 w-4 flex-shrink-0" />
                              {formatCoordinates(selectedCity.lat, selectedCity.lon, 5)}
                            </span>
                            <a
                              href={`https://www.openstreetmap.org/?mlat=${encodeURIComponent(selectedCity.lat)}&mlon=${encodeURIComponent(selectedCity.lon)}#map=12/${encodeURIComponent(selectedCity.lat)}/${encodeURIComponent(selectedCity.lon)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:underline font-medium"
                            >
                              View on OpenStreetMap
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                        {country && (
                          <div className="flex flex-col items-center gap-1">
                            <Image
                              src={country.flags.svg}
                              alt={country.flags.alt || country.name.common}
                              width={96}
                              height={64}
                              className="w-24 h-16 object-cover rounded-lg shadow border border-gray-200 dark:border-gray-700"
                            />
                            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                              {country.name.common}
                            </span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Weather Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Thermometer className="h-5 w-5 text-orange-500" />
                        Current Weather
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {detailLoading ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {[...Array(4)].map((_, i) => (
                            <div key={i} className="h-20 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />
                          ))}
                        </div>
                      ) : weather?.current ? (
                        <>
                          <div className="flex items-center gap-4 mb-6">
                            <span className="text-6xl">
                              {weatherCodeToEmoji[weather.current.weather_code] || '🌡️'}
                            </span>
                            <div>
                              <div className="text-5xl font-bold text-gray-900 dark:text-white">
                                {Math.round(weather.current.temperature_2m)}°C
                              </div>
                              <p className="text-gray-600 dark:text-gray-400 mt-1">
                                {weatherCodeToDescription[weather.current.weather_code] || 'Unknown conditions'}
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-3">
                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex flex-col items-center gap-1 text-center">
                              <Droplets className="h-5 w-5 text-blue-500" />
                              <p className="text-xs text-gray-500 dark:text-gray-400">Humidity</p>
                              <p className="font-bold text-gray-900 dark:text-white">{weather.current.relative_humidity_2m}%</p>
                            </div>
                            <div className="p-3 bg-cyan-50 dark:bg-cyan-900/20 rounded-xl flex flex-col items-center gap-1 text-center">
                              <Wind className="h-5 w-5 text-cyan-500" />
                              <p className="text-xs text-gray-500 dark:text-gray-400">Wind</p>
                              <p className="font-bold text-gray-900 dark:text-white">{weather.current.wind_speed_10m} km/h</p>
                            </div>
                            <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl flex flex-col items-center gap-1 text-center">
                              <Eye className="h-5 w-5 text-orange-500" />
                              <p className="text-xs text-gray-500 dark:text-gray-400">Feels Like</p>
                              <p className="font-bold text-gray-900 dark:text-white">{Math.round(weather.current.apparent_temperature)}°C</p>
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="text-center py-6 text-gray-500 dark:text-gray-400">
                          <p className="text-3xl mb-2">⚠️</p>
                          <p className="text-sm">Weather data unavailable for this location.</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Country Info Card */}
                  {!detailLoading && country && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Globe className="h-5 w-5 text-primary-600" />
                          Country Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Country</p>
                            <p className="font-semibold text-gray-900 dark:text-white">{country.name.common}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Official Name</p>
                            <p className="font-semibold text-gray-900 dark:text-white">{country.name.official}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Capital</p>
                            <p className="font-semibold text-gray-900 dark:text-white">{country.capital?.join(', ') || '—'}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Population</p>
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {country.population ? country.population.toLocaleString() : '—'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Region</p>
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {country.region}{country.subregion ? ` — ${country.subregion}` : ''}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Area</p>
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {country.area ? `${country.area.toLocaleString()} km²` : '—'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Languages</p>
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {Object.values(country.languages || {}).join(', ') || '—'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Currency</p>
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {Object.entries(country.currencies || {})
                                .map(([code, c]) => `${c.name} (${c.symbol || code})`)
                                .join(', ') || '—'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Timezone</p>
                            <p className="font-semibold text-gray-900 dark:text-white">{country.timezones?.[0] || '—'}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Coordinates</p>
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {formatCoordinates(selectedCity.lat, selectedCity.lon, 4)}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function CitiesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-gray-500 dark:text-gray-400">Loading...</div></div>}>
      <CitiesContent />
    </Suspense>
  )
}
