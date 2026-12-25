'use client'

import { useState, useEffect } from 'react'
import { Bus, Train, Car, MapPin, Clock, TrendingUp, AlertTriangle, Star, Bell, Check, Navigation } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

interface BusRoute {
  number: string
  destination: string
  nextArrival: string
  status: string
  delay: number
}

const busRoutes: BusRoute[] = [
  { number: '100', destination: 'Colombo - Galle', nextArrival: '5 min', status: 'On Time', delay: 0 },
  { number: '101', destination: 'Colombo - Kandy', nextArrival: '12 min', status: 'On Time', delay: 0 },
  { number: '138', destination: 'Colombo - Maharagama', nextArrival: '8 min', status: 'Delayed', delay: 3 },
  { number: '400', destination: 'Colombo - Negombo', nextArrival: '15 min', status: 'On Time', delay: 0 },
  { number: '17', destination: 'Kandy - Jaffna', nextArrival: '20 min', status: 'On Time', delay: 0 },
  { number: '120', destination: 'Colombo - Horana', nextArrival: '10 min', status: 'On Time', delay: 0 },
  { number: '154', destination: 'Kiribathgoda - Angulana', nextArrival: '14 min', status: 'Delayed', delay: 4 },
  { number: 'EX-1', destination: 'Makumbura - Galle (Expressway)', nextArrival: '18 min', status: 'On Time', delay: 0 },
]

const trainSchedule = [
  { line: 'Coastal Line', from: 'Colombo Fort', to: 'Galle', departure: '10:15 AM', status: 'Boarding' },
  { line: 'Main Line', from: 'Colombo Fort', to: 'Kandy', departure: '10:25 AM', status: 'On Time' },
  { line: 'Northern Line', from: 'Colombo Fort', to: 'Jaffna', departure: '10:40 AM', status: 'Delayed' },
  { line: 'Puttalam Line', from: 'Colombo Fort', to: 'Negombo', departure: '11:00 AM', status: 'On Time' },
]

const trafficStatus: { location: string; status: string; color: 'danger' | 'warning' | 'success' }[] = [
  { location: 'Galle Road', status: 'Heavy', color: 'danger' },
  { location: 'Kandy Road', status: 'Moderate', color: 'warning' },
  { location: 'Marine Drive', status: 'Clear', color: 'success' },
  { location: 'Colombo Fort', status: 'Heavy', color: 'danger' },
  { location: 'Negombo Road', status: 'Clear', color: 'success' },
]

const plannerDestinations = ['Galle', 'Kandy', 'Maharagama', 'Negombo', 'Jaffna']

export default function TransportationPage() {
  const [showAllRoutes, setShowAllRoutes] = useState(false)
  const [favoriteRoutes, setFavoriteRoutes] = useState<string[]>([])
  const [showPlanner, setShowPlanner] = useState(false)
  const [plannerTo, setPlannerTo] = useState('Galle')
  const [reminderRoute, setReminderRoute] = useState('')
  const [showReminderBox, setShowReminderBox] = useState(false)
  const [reminderSaved, setReminderSaved] = useState('')

  useEffect(() => {
    try {
      const savedFavs = localStorage.getItem('smartcity_fav_routes')
      if (savedFavs) {
        const parsed = JSON.parse(savedFavs)
        if (Array.isArray(parsed)) setFavoriteRoutes(parsed)
      }
      const savedRem = localStorage.getItem('smartcity_route_reminder')
      if (savedRem) setReminderSaved(savedRem)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const toggleFavorite = (routeNum: string) => {
    setFavoriteRoutes((prev) => {
      const next = prev.includes(routeNum) ? prev.filter((r) => r !== routeNum) : [...prev, routeNum]
      try {
        localStorage.setItem('smartcity_fav_routes', JSON.stringify(next))
      } catch {
        // Ignore storage errors
      }
      return next
    })
  }

  const saveReminder = () => {
    const chosen = reminderRoute || `${busRoutes[0].number} (${busRoutes[0].destination})`
    setReminderSaved(chosen)
    try {
      localStorage.setItem('smartcity_route_reminder', chosen)
    } catch {
      // Ignore storage errors
    }
    setShowReminderBox(false)
  }

  const visibleRoutes = showAllRoutes ? busRoutes : busRoutes.slice(0, 5)
  const matchingBuses = busRoutes.filter((b) => b.destination.toLowerCase().includes(plannerTo.toLowerCase()))
  const matchingTrains = trainSchedule.filter((t) => t.to.toLowerCase().includes(plannerTo.toLowerCase()))

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Transportation
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Bus &amp; train schedules, traffic updates, and route planning across Sri Lanka
          </p>
        </div>

        {/* Traffic Alert */}
        <Card className="mb-8 border-l-4 border-l-yellow-500">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Traffic Advisory
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Heavy congestion reported on Galle Road and Colombo Fort approaches during peak hours.
                  Consider Marine Drive or rail services as alternate routes.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Bus Schedules */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Bus className="h-6 w-6 text-blue-600" />
                      Bus Schedules
                    </CardTitle>
                    <CardDescription>
                      Showing {visibleRoutes.length} of {busRoutes.length} routes
                    </CardDescription>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => setShowAllRoutes((prev) => !prev)}>
                    {showAllRoutes ? 'Show Fewer Routes' : 'View All Routes'}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {visibleRoutes.map((route) => {
                    const isFav = favoriteRoutes.includes(route.number)
                    return (
                      <div
                        key={route.number}
                        className="flex items-center justify-between gap-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0">
                            {route.number}
                          </div>
                          <div className="min-w-0">
                            <div className="font-medium text-gray-900 dark:text-white truncate">
                              {route.destination}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <Clock className="h-4 w-4" />
                              Next: {route.nextArrival}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <Badge variant={route.delay > 0 ? 'warning' : 'success'}>
                            {route.status}
                          </Badge>
                          <button
                            type="button"
                            onClick={() => toggleFavorite(route.number)}
                            aria-label={isFav ? `Unfavorite route ${route.number}` : `Favorite route ${route.number}`}
                            className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
                          >
                            <Star className={`h-4 w-4 ${isFav ? 'fill-yellow-400 text-yellow-500' : 'text-gray-400'}`} />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Train Schedule */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Train className="h-6 w-6 text-purple-600" />
                  Train Schedule
                </CardTitle>
                <CardDescription>Upcoming departures from Colombo Fort</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trainSchedule.map((train) => (
                    <div
                      key={train.line}
                      className="flex items-center justify-between gap-3 p-4 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <Badge variant="info">{train.line}</Badge>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            Departure: {train.departure}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <MapPin className="h-4 w-4" />
                          {train.from} → {train.to}
                        </div>
                      </div>
                      <Badge variant={train.status === 'Delayed' ? 'warning' : train.status === 'Boarding' ? 'info' : 'success'}>
                        {train.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Traffic Status Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-6 w-6 text-orange-600" />
                  Traffic Status
                </CardTitle>
                <CardDescription>Current road corridor conditions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {trafficStatus.map((traffic) => (
                    <div key={traffic.location} className="flex items-center justify-between">
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {traffic.location}
                      </span>
                      <Badge variant={traffic.color}>
                        {traffic.status}
                      </Badge>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      Peak Hours
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Morning: 7:00 AM - 9:30 AM<br />
                    Evening: 5:00 PM - 7:30 PM
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  className="w-full justify-start"
                  variant={showPlanner ? 'primary' : 'outline'}
                  onClick={() => setShowPlanner((prev) => !prev)}
                >
                  <Navigation className="h-4 w-4 mr-2" />
                  Plan Route
                </Button>

                {showPlanner && (
                  <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 space-y-2 text-sm">
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">
                      Destination from Colombo:
                    </label>
                    <select
                      value={plannerTo}
                      onChange={(e) => setPlannerTo(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    >
                      {plannerDestinations.map((dest) => (
                        <option key={dest} value={dest}>{dest}</option>
                      ))}
                    </select>
                    <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1 pt-1">
                      {matchingBuses.map((b) => (
                        <div key={b.number}>🚌 Bus #{b.number}: {b.destination} ({b.nextArrival})</div>
                      ))}
                      {matchingTrains.map((t) => (
                        <div key={t.line}>🚆 {t.line}: Departs {t.departure} ({t.status})</div>
                      ))}
                    </div>
                  </div>
                )}

                <Button
                  className="w-full justify-start"
                  variant={showReminderBox ? 'primary' : 'outline'}
                  onClick={() => setShowReminderBox((prev) => !prev)}
                >
                  <Bell className="h-4 w-4 mr-2" />
                  Set Departure Reminder
                </Button>

                {showReminderBox && (
                  <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 space-y-2 text-sm">
                    <select
                      value={reminderRoute}
                      onChange={(e) => setReminderRoute(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    >
                      {busRoutes.map((r) => (
                        <option key={r.number} value={`Bus ${r.number} (${r.destination})`}>
                          Bus {r.number} — {r.destination}
                        </option>
                      ))}
                    </select>
                    <Button size="sm" className="w-full" onClick={saveReminder}>
                      Save Reminder
                    </Button>
                  </div>
                )}

                {reminderSaved && (
                  <div className="p-2.5 rounded-md bg-green-50 dark:bg-green-900/20 text-xs text-green-800 dark:text-green-300 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5" />
                      Reminder: {reminderSaved}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setReminderSaved('')
                        try {
                          localStorage.removeItem('smartcity_route_reminder')
                        } catch {}
                      }}
                      className="underline"
                    >
                      Clear
                    </button>
                  </div>
                )}

                {favoriteRoutes.length > 0 && (
                  <div className="p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 text-xs text-gray-700 dark:text-gray-300">
                    <div className="font-semibold mb-1 flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-500" />
                      Saved Favorite Routes
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {favoriteRoutes.map((num) => (
                        <Badge key={num} variant="info">Route {num}</Badge>
                      ))}
                    </div>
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
