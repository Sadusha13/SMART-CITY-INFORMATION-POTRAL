'use client'

import { useEffect, useRef } from 'react'
import type LType from 'leaflet'
import 'leaflet/dist/leaflet.css'

export interface MapLocation {
  id: string
  name: string
  type: 'hospital' | 'school' | 'education' | 'transport' | 'shopping' | 'government' | 'community' | 'parking'
  address: string
  lat: number
  lng: number
  markerHex: string
}

interface LeafletCityMapProps {
  locations: MapLocation[]
  selectedLocation: MapLocation | null
  userCoords: { lat: number; lng: number } | null
  onSelectLocation: (loc: MapLocation) => void
}

export default function LeafletCityMap({
  locations,
  selectedLocation,
  userCoords,
  onSelectLocation,
}: LeafletCityMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<LType.Map | null>(null)
  const layerGroupRef = useRef<LType.LayerGroup | null>(null)
  const leafletRef = useRef<typeof LType | null>(null)
  const onSelectRef = useRef(onSelectLocation)
  onSelectRef.current = onSelectLocation

  // Initialize Leaflet map once on client
  useEffect(() => {
    let active = true

    async function initMap() {
      if (!containerRef.current || mapRef.current) return
      const L = (await import('leaflet')).default
      if (!active || !containerRef.current) return

      leafletRef.current = L
      const map = L.map(containerRef.current, {
        center: [6.9219, 79.8586],
        zoom: 13,
        zoomControl: true,
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map)

      layerGroupRef.current = L.layerGroup().addTo(map)
      mapRef.current = map
    }

    initMap()

    return () => {
      active = false
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
        layerGroupRef.current = null
      }
    }
  }, [])

  // Sync markers whenever filtered locations, selection, or user location changes
  useEffect(() => {
    const L = leafletRef.current
    const group = layerGroupRef.current
    const map = mapRef.current
    if (!L || !group || !map) return

    group.clearLayers()

    locations.forEach((loc) => {
      const isSelected = selectedLocation?.id === loc.id
      const size = isSelected ? 22 : 16
      const icon = L.divIcon({
        className: 'custom-map-pin',
        html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${loc.markerHex};border:3px solid #ffffff;box-shadow:0 2px 8px rgba(0,0,0,0.4);${isSelected ? 'transform:scale(1.2);outline:3px solid #2563eb;' : ''}"></div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      })

      const marker = L.marker([loc.lat, loc.lng], { icon })
      marker.bindTooltip(loc.name, { direction: 'top', offset: [0, -8] })
      marker.on('click', () => onSelectRef.current(loc))
      marker.addTo(group)
    })

    if (userCoords) {
      const userIcon = L.divIcon({
        className: 'user-location-pin',
        html: '<div style="width:16px;height:16px;border-radius:9999px;background:#2563eb;border:3px solid #ffffff;box-shadow:0 0 0 5px rgba(37,99,235,0.28);"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      })
      L.marker([userCoords.lat, userCoords.lng], { icon: userIcon })
        .bindTooltip('Your Location', { direction: 'top' })
        .addTo(group)
    }
  }, [locations, selectedLocation, userCoords])

  // Fly to selected location
  useEffect(() => {
    if (mapRef.current && selectedLocation) {
      mapRef.current.flyTo([selectedLocation.lat, selectedLocation.lng], 15, { duration: 0.6 })
    }
  }, [selectedLocation])

  // Fly to user location when first obtained
  useEffect(() => {
    if (mapRef.current && userCoords) {
      mapRef.current.flyTo([userCoords.lat, userCoords.lng], 14, { duration: 0.6 })
    }
  }, [userCoords])

  return (
    <div
      ref={containerRef}
      className="w-full h-[560px] rounded-lg overflow-hidden z-0 border border-gray-200 dark:border-gray-700"
      aria-label="Interactive Colombo City Map"
    />
  )
}
