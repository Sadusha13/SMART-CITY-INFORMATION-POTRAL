'use client'

import { useState } from 'react'
import { Newspaper, Calendar, AlertCircle, Info, Clock, MapPin, CheckCircle2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

interface NewsArticle {
  id: string
  title: string
  category: string
  date: string
  excerpt: string
  fullText: string
  image: string
  priority: 'high' | 'normal'
}

const newsArticles: NewsArticle[] = [
  {
    id: 'light-rail',
    title: 'Colombo Light Rail Transit Upgrades Progress',
    category: 'Infrastructure',
    date: '2 hours ago',
    excerpt: 'Urban transit modernization plans move forward to ease daily commuter congestion across Colombo.',
    fullText:
      'Transport planners have outlined updated corridor alignments connecting Colombo Fort, Borella, and Battaramulla. Dedicated feeder buses and upgraded pedestrian crossings are being integrated into key interchanges.',
    image: '🚈',
    priority: 'high',
  },
  {
    id: 'esala-perahera',
    title: 'Kandy Esala Perahera Cultural Schedule Published',
    category: 'Culture',
    date: '1 day ago',
    excerpt: 'Festival procession routes, viewing zones, and visitor shuttle details announced for Kandy.',
    fullText:
      'Visitors travelling to Kandy for the annual cultural pageant are advised to use designated park-and-ride shuttles from Peradeniya and Katugastota. Special traffic diversions apply around the Temple of the Tooth precinct after 5:00 PM.',
    image: '🎉',
    priority: 'normal',
  },
  {
    id: 'sltb-express',
    title: 'SLTB Expands Express Bus Frequency on Southern Corridor',
    category: 'Transportation',
    date: '3 days ago',
    excerpt: 'Sri Lanka Transport Board adds peak-hour express departures between Colombo and Galle.',
    fullText:
      'Additional air-conditioned express buses now run every 20 minutes from Makumbura Multimodal Transport Center to Galle and Matara during morning and evening rush hours.',
    image: '🚌',
    priority: 'high',
  },
  {
    id: 'green-parks',
    title: 'Urban Greening & Wetland Park Initiative Expanded',
    category: 'Environment',
    date: '5 days ago',
    excerpt: 'Colombo expands urban wetland walkways and tree-planting zones to reduce city heat.',
    fullText:
      'New shaded walking trails, stormwater retention gardens, and solar pathway lighting have been added across Beddagana and Viharamahadevi Park as part of sustainable urban resilience efforts.',
    image: '🌿',
    priority: 'normal',
  },
  {
    id: 'public-wifi',
    title: 'Free Public Wi-Fi Active in Major Colombo Parks',
    category: 'Technology',
    date: '1 week ago',
    excerpt: 'Public Wi-Fi access points are now live across key civic squares, libraries, and transit hubs.',
    fullText:
      'Citizens and visitors can connect to the municipal public Wi-Fi portal at Colombo Public Library, Viharamahadevi Park, and Colombo Fort Station for up to 2 hours of complimentary daily access.',
    image: '📶',
    priority: 'normal',
  },
  {
    id: 'health-screening',
    title: 'Free Community Health Screening Clinics This Month',
    category: 'Health',
    date: '1 week ago',
    excerpt: 'Mobile municipal health units offering blood pressure, vision, and dengue awareness checks.',
    fullText:
      'Community medical teams will operate from 9:00 AM to 2:00 PM at district community centers in Dehiwala, Wellawatte, and Borella. No prior appointment is required.',
    image: '🩺',
    priority: 'normal',
  },
]

const upcomingEvents = [
  {
    title: 'Colombo City Run',
    month: 'JAN',
    day: '10',
    time: '6:00 AM',
    location: 'Galle Face Green',
    type: 'Sports',
  },
  {
    title: 'Digital Lanka Tech Expo',
    month: 'JAN',
    day: '18',
    time: '10:00 AM',
    location: 'BMICH Convention Center',
    type: 'Technology',
  },
  {
    title: 'Community Wellness Day',
    month: 'FEB',
    day: '02',
    time: '9:00 AM',
    location: 'Viharamahadevi Park',
    type: 'Health',
  },
  {
    title: 'Island Heritage Fair',
    month: 'FEB',
    day: '14',
    time: '2:00 PM',
    location: 'Independence Square',
    type: 'Culture',
  },
  {
    title: 'Coastal Clean-Up Drive',
    month: 'FEB',
    day: '22',
    time: '7:00 AM',
    location: 'Mount Lavinia Beach',
    type: 'Environment',
  },
]

const alerts = [
  {
    title: 'Road Works — Galle Road (Colombo 03)',
    message: 'Nighttime resurfacing from 10:00 PM to 5:00 AM. Use Marine Drive as an alternate route.',
    type: 'warning' as const,
    date: 'Active',
  },
  {
    title: 'Scheduled Water Maintenance — Zone C',
    message: 'Low water pressure expected on Sunday from 1:00 AM to 5:00 AM during valve upgrades.',
    type: 'info' as const,
    date: 'Upcoming',
  },
  {
    title: 'Monsoon Weather Advisory',
    message: 'Afternoon thundershowers expected across Western and Sabaragamuwa provinces.',
    type: 'info' as const,
    date: 'Advisory',
  },
]

const categories = ['All', ...Array.from(new Set(newsArticles.map((a) => a.category)))]

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [expandedIds, setExpandedIds] = useState<string[]>([])
  const [visibleCount, setVisibleCount] = useState(4)
  const [showAllEvents, setShowAllEvents] = useState(false)
  const [selectedEventTitle, setSelectedEventTitle] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [subscribedEmail, setSubscribedEmail] = useState('')
  const [emailError, setEmailError] = useState('')

  const filteredArticles =
    selectedCategory === 'All'
      ? newsArticles
      : newsArticles.filter((a) => a.category === selectedCategory)

  const displayedArticles = filteredArticles.slice(0, visibleCount)
  const displayedEvents = showAllEvents ? upcomingEvents : upcomingEvents.slice(0, 3)

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.')
      return
    }
    setEmailError('')
    setSubscribedEmail(trimmed)
    setEmail('')
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            City News &amp; Announcements
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Latest updates, events, and important notices from across the city
          </p>
        </div>

        {/* Important Alerts */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Important Alerts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {alerts.map((alert) => (
              <Card
                key={alert.title}
                className={`border-l-4 ${
                  alert.type === 'warning'
                    ? 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                    : 'border-l-blue-500 bg-blue-50 dark:bg-blue-900/20'
                }`}
              >
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    {alert.type === 'warning' ? (
                      <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    ) : (
                      <Info className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    )}
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {alert.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {alert.message}
                      </p>
                      <Badge variant={alert.type === 'warning' ? 'warning' : 'info'}>
                        {alert.date}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main News Feed */}
          <div className="lg:col-span-2">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setSelectedCategory(category)
                    setVisibleCount(4)
                  }}
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="space-y-6">
              {displayedArticles.map((article) => {
                const isExpanded = expandedIds.includes(article.id)
                return (
                  <Card key={article.id} hover>
                    <CardHeader>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="text-4xl">{article.image}</div>
                          <div>
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <Badge variant="info">{article.category}</Badge>
                              {article.priority === 'high' && (
                                <Badge variant="danger">High Priority</Badge>
                              )}
                            </div>
                            <CardTitle className="text-xl">{article.title}</CardTitle>
                          </div>
                        </div>
                      </div>
                      <CardDescription className="flex items-center gap-2 text-xs">
                        <Clock className="h-3 w-3" />
                        {article.date}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 dark:text-gray-400 mb-3">
                        {article.excerpt}
                      </p>
                      {isExpanded && (
                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
                          {article.fullText}
                        </p>
                      )}
                      <Button variant="outline" size="sm" onClick={() => toggleExpand(article.id)}>
                        {isExpanded ? 'Show Less' : 'Read More →'}
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {filteredArticles.length > 4 && (
              <div className="mt-6 text-center">
                <Button
                  variant="outline"
                  onClick={() =>
                    setVisibleCount((prev) => (prev >= filteredArticles.length ? 4 : filteredArticles.length))
                  }
                >
                  {visibleCount >= filteredArticles.length ? 'Show Fewer Articles' : 'Load More News'}
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            {/* Upcoming Events */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-purple-600" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {displayedEvents.map((event) => {
                    const isSelected = selectedEventTitle === event.title
                    return (
                      <button
                        type="button"
                        key={event.title}
                        onClick={() => setSelectedEventTitle(isSelected ? null : event.title)}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${
                          isSelected
                            ? 'bg-primary-50 dark:bg-primary-900/30 border border-primary-500'
                            : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                            <div className="text-[10px] font-semibold text-primary-600 dark:text-primary-400">
                              {event.month}
                            </div>
                            <div className="text-lg font-bold leading-tight text-primary-600 dark:text-primary-400">
                              {event.day}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-1">
                              {event.title}
                            </h4>
                            <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {event.time}
                              </div>
                              {isSelected && (
                                <div className="flex items-center gap-1 text-primary-600 dark:text-primary-400 font-medium">
                                  <MapPin className="h-3 w-3" />
                                  {event.location}
                                </div>
                              )}
                              <div>
                                <Badge variant="default" className="text-xs">
                                  {event.type}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
                <Button
                  className="w-full mt-4"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAllEvents((prev) => !prev)}
                >
                  {showAllEvents ? 'Show Fewer Events' : `View All Events (${upcomingEvents.length})`}
                </Button>
              </CardContent>
            </Card>

            {/* Quick Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Portal Feed Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <div className="flex items-center gap-2">
                    <Newspaper className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Published Articles
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {newsArticles.length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Upcoming Events
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {upcomingEvents.length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-purple-600" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Active Notices
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {alerts.length}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Stay Updated</CardTitle>
                <CardDescription>Subscribe to city news &amp; alerts</CardDescription>
              </CardHeader>
              <CardContent>
                {subscribedEmail ? (
                  <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 text-sm text-green-800 dark:text-green-300 flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <div>
                      Subscribed <strong>{subscribedEmail}</strong> for city updates.
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} noValidate>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      aria-label="Newsletter email address"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md mb-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                    {emailError && <p className="text-xs text-red-500 mb-2">{emailError}</p>}
                    <Button type="submit" className="w-full">
                      Subscribe
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
