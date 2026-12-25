'use client'

import { useState, useEffect, useMemo } from 'react'
import {
  MapPin,
  Hospital,
  School,
  Bus,
  ShoppingBag,
  Building2,
  Trees,
  ParkingSquare,
  Search,
  Star,
  Navigation,
  LocateFixed,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import LeafletCityMap, { type MapLocation } from '@/components/LeafletCityMap'

interface CityPlace extends MapLocation {
  icon: typeof Hospital
  color: string
  bgColor: string
}

const locations: CityPlace[] = [
  {
    id: 'national-hospital',
    name: 'National Hospital of Sri Lanka',
    type: 'hospital',
    address: 'Regent Street, Colombo 07',
    icon: Hospital,
    lat: 6.9189,
    lng: 79.8690,
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    markerHex: '#dc2626',
  },
  {
    id: 'asiri-surgical',
    name: 'Asiri Surgical Hospital',
    type: 'hospital',
    address: '21 Kirimandala Mawatha, Colombo 05',
    icon: Hospital,
    lat: 6.8935,
    lng: 79.8763,
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    markerHex: '#dc2626',
  },
  {
    id: 'royal-college',
    name: 'Royal College Colombo',
    type: 'school',
    address: 'Rajakeeya Mawatha, Colombo 07',
    icon: School,
    lat: 6.9052,
    lng: 79.8617,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    markerHex: '#2563eb',
  },
  {
    id: 'public-library',
    name: 'Colombo Public Library',
    type: 'education',
    address: '15 Sir Marcus Fernando Mawatha, Colombo 07',
    icon: School,
    lat: 6.9114,
    lng: 79.8614,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    markerHex: '#2563eb',
  },
  {
    id: 'fort-station',
    name: 'Colombo Fort Railway Station',
    type: 'transport',
    address: 'Olcott Mawatha, Colombo 01',
    icon: Bus,
    lat: 6.9338,
    lng: 79.8500,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    markerHex: '#16a34a',
  },
  {
    id: 'pettah-bus',
    name: 'Pettah Central Bus Stand',
    type: 'transport',
    address: 'Bastian Mawatha, Colombo 11',
    icon: Bus,
    lat: 6.9351,
    lng: 79.8548,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    markerHex: '#16a34a',
  },
  {
    id: 'one-galle-face',
    name: 'One Galle Face Mall',
    type: 'shopping',
    address: '1A Centre Road, Colombo 02',
    icon: ShoppingBag,
    lat: 6.9271,
    lng: 79.8449,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    markerHex: '#9333ea',
  },
  {
    id: 'town-hall',
    name: 'Colombo Municipal Council (Town Hall)',
    type: 'government',
    address: 'Dr C.W.W. Kannangara Mawatha, Colombo 07',
    icon: Building2,
    lat: 6.9158,
    lng: 79.8634,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
    markerHex: '#ca8a04',
  },
  {
    id: 'viharamahadevi-park',
    name: 'Viharamahadevi Park',
    type: 'community',
    address: 'Cinnamon Gardens, Colombo 07',
    icon: Trees,
    lat: 6.9136,
    lng: 79.8617,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    markerHex: '#ea580c',
  },
  {
    id: 'galle-face-parking',
    name: 'Galle Face Public Parking',
    type: 'parking',
    address: 'Galle Face Center Road, Colombo 01',
    icon: ParkingSquare,
    lat: 6.9245,
    lng: 79.8453,
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
    markerHex: '#4b5563',
  },
]

type CategoryKey = 'All' | 'Hospital' | 'Education' | 'Transport' | 'Shopping' | 'Government' | 'Community' | 'Parking' | 'Favorites'

function matchesCategory(loc: CityPlace, category: CategoryKey, favorites: string[]): boolean {
  if (category === 'All') return true
  if (category === 'Favorites') return favorites.includes(loc.id)
  if (category === 'Education') return loc.type === 'school' || loc.type === 'education'
  return loc.type === category.toLowerCase()
}

function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export default function MapPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLocation, setSelectedLocation] = useState<CityPlace | null>(null)
  const [favorites, setFavorites] = useState<string[]>([])
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [geoStatus, setGeoStatus] = useState('')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('smartcity_map_favorites')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) setFavorites(parsed)
      }
    } catch {
      // Ignore storage errors
    }
  }, [])

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      try {
        localStorage.setItem('smartcity_map_favorites', JSON.stringify(next))
      } catch {
        // Ignore storage errors
      }
      return next
    })
  }

  const locateMe = () => {
    if (!navigator.geolocation) {
      setGeoStatus('Geolocation is not supported by your browser.')
      return
    }
    setGeoStatus('Locating...')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setGeoStatus('Sorted by distance from your location.')
      },
      () => {
        setGeoStatus('Unable to access your location.')
      }
    )
  }

  const categories: { name: CategoryKey; count: number }[] = [
    { name: 'All', count: locations.length },
    { name: 'Hospital', count: locations.filter((l) => matchesCategory(l, 'Hospital', favorites)).length },
    { name: 'Education', count: locations.filter((l) => matchesCategory(l, 'Education', favorites)).length },
    { name: 'Transport', count: locations.filter((l) => matchesCategory(l, 'Transport', favorites)).length },
    { name: 'Shopping', count: locations.filter((l) => matchesCategory(l, 'Shopping', favorites)).length },
    { name: 'Government', count: locations.filter((l) => matchesCategory(l, 'Government', favorites)).length },
    { name: 'Community', count: locations.filter((l) => matchesCategory(l, 'Community', favorites)).length },
    { name: 'Parking', count: locations.filter((l) => matchesCategory(l, 'Parking', favorites)).length },
    { name: 'Favorites', count: favorites.length },
  ]

  const filteredLocations = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    const list = locations.filter((l) => {
      const catMatch = matchesCategory(l, selectedCategory, favorites)
      const searchMatch =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.address.toLowerCase().includes(q) ||
        l.type.toLowerCase().includes(q)
      return catMatch && searchMatch
    })

    if (userCoords) {
      return [...list].sort(
        (a, b) =>
          distanceKm(userCoords.lat, userCoords.lng, a.lat, a.lng) -
          distanceKm(userCoords.lat, userCoords.lng, b.lat, b.lng)
      )
    }
    return list
  }, [selectedCategory, searchTerm, favorites, userCoords])

  // Clear selection if filtered out
  useEffect(() => {
    if (selectedLocation && !filteredLocations.some((l) => l.id === selectedLocation.id)) {
      setSelectedLocation(null)
    }
  }, [filteredLocations, selectedLocation])

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Interactive City Map
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Explore hospitals, schools, transport hubs, and civic landmarks across Colombo
          </p>
        </div>

        {/* Search & Geolocation Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search places by name, address, or type..."
              aria-label="Search city locations"
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>
          <button
            type="button"
            onClick={locateMe}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium transition-colors"
          >
            <LocateFixed className="h-4 w-4" />
            Search Nearby
          </button>
        </div>
        {geoStatus && (
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">{geoStatus}</p>
        )}

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2.5">
            {categories.map((category) => (
              <button
                type="button"
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === category.name
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {category.name}
                <span className="ml-2 px-2 py-0.5 rounded-full bg-black/10 dark:bg-white/20 text-xs">
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Interactive Leaflet Map */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between flex-wrap gap-2">
                <div>
                  <CardTitle>Colombo City Map</CardTitle>
                  <CardDescription>Click any marker or list item to inspect and get directions</CardDescription>
                </div>
                {selectedLocation && (
                  <a
                    href={`https://www.openstreetmap.org/directions?to=${selectedLocation.lat}%2C${selectedLocation.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary-600 text-white rounded-md text-xs font-medium hover:bg-primary-700 transition-colors"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Get Directions to {selectedLocation.name}
                  </a>
                )}
              </CardHeader>
              <CardContent>
                <LeafletCityMap
                  locations={filteredLocations}
                  selectedLocation={selectedLocation}
                  userCoords={userCoords}
                  onSelectLocation={(loc) => {
                    const matched = locations.find((l) => l.id === loc.id) ?? null
                    setSelectedLocation(matched)
                  }}
                />

                {selectedLocation && (
                  <div className="mt-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`${selectedLocation.bgColor} p-2.5 rounded-lg`}>
                        <selectedLocation.icon className={`h-5 w-5 ${selectedLocation.color}`} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                          {selectedLocation.name}
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {selectedLocation.address} • {selectedLocation.lat.toFixed(4)}° N, {selectedLocation.lng.toFixed(4)}° E
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleFavorite(selectedLocation.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-gray-300 dark:border-gray-600 text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            favorites.includes(selectedLocation.id) ? 'fill-yellow-400 text-yellow-500' : 'text-gray-400'
                          }`}
                        />
                        {favorites.includes(selectedLocation.id) ? 'Saved' : 'Save'}
                      </button>
                      <a
                        href={`https://www.openstreetmap.org/directions?to=${selectedLocation.lat}%2C${selectedLocation.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary-600 text-white rounded-md text-xs font-medium hover:bg-primary-700 transition-colors"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        Get Directions
                      </a>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Location List Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Locations</CardTitle>
                <CardDescription>
                  {filteredLocations.length} {filteredLocations.length === 1 ? 'place' : 'places'} found
                </CardDescription>
              </CardHeader>
              <CardContent>
                {filteredLocations.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400 py-8 text-center">
                    No matching places found.
                  </p>
                ) : (
                  <div className="space-y-2 max-h-[560px] overflow-y-auto">
                    {filteredLocations.map((location) => {
                      const isFav = favorites.includes(location.id)
                      const dist = userCoords
                        ? `${distanceKm(userCoords.lat, userCoords.lng, location.lat, location.lng).toFixed(1)} km`
                        : null

                      return (
                        <div
                          key={location.id}
                          className={`w-full p-3 rounded-lg transition-all flex items-center gap-2 ${
                            selectedLocation?.id === location.id
                              ? 'bg-primary-100 dark:bg-primary-900 border border-primary-600'
                              : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedLocation(location)}
                            className="flex items-center gap-3 flex-1 min-w-0 text-left"
                          >
                            <div className={`${location.bgColor} p-2 rounded-lg flex-shrink-0`}>
                              <location.icon className={`h-5 w-5 ${location.color}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-sm text-gray-900 dark:text-white truncate">
                                {location.name}
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge variant="default" className="text-xs">
                                  {location.type}
                                </Badge>
                                {dist && (
                                  <span className="text-xs text-primary-600 dark:text-primary-400 font-medium">
                                    {dist}
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleFavorite(location.id)}
                            aria-label={isFav ? `Remove ${location.name} from favorites` : `Save ${location.name} to favorites`}
                            className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
                          >
                            <Star
                              className={`h-4 w-4 ${isFav ? 'fill-yellow-400 text-yellow-500' : 'text-gray-400'}`}
                            />
                          </button>
                          <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0" />
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
