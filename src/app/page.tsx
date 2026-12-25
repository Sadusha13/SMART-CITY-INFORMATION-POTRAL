import Link from 'next/link'
import { Bus, AlertCircle, Cloud, Briefcase, Newspaper, Map, Globe, Clock, ShieldCheck, Compass } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import CitySearchBar from '@/components/CitySearchBar'

const services = [
  {
    title: 'Transportation',
    description: 'Bus & train schedules, routes, and traffic advisories',
    icon: Bus,
    href: '/transportation',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
  },
  {
    title: 'Emergency Services',
    description: 'Sri Lanka Police, Ambulance (1990), Fire & hospital contacts',
    icon: AlertCircle,
    href: '/emergency',
    color: 'text-red-600 dark:text-red-400',
    bgColor: 'bg-red-100 dark:bg-red-900/30',
  },
  {
    title: 'Weather Updates',
    description: 'Live forecasts, UV index & conditions across Sri Lanka',
    icon: Cloud,
    href: '/weather',
    color: 'text-cyan-600 dark:text-cyan-400',
    bgColor: 'bg-cyan-100 dark:bg-cyan-900/30',
  },
  {
    title: 'Public Services',
    description: 'Waste collection schedules, utilities & government offices',
    icon: Briefcase,
    href: '/services',
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
  },
  {
    title: 'City News',
    description: 'Latest announcements, public notices & upcoming events',
    icon: Newspaper,
    href: '/news',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
  },
  {
    title: 'City Map',
    description: 'Interactive Leaflet map with key locations & directions',
    icon: Map,
    href: '/map',
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-100 dark:bg-orange-900/30',
  },
]

const stats = [
  { label: 'Core Service Hubs', value: '6', icon: Briefcase, badge: 'Active' },
  { label: 'Emergency Hotlines', value: '24/7', icon: ShieldCheck, badge: 'Island-wide' },
  { label: 'Cities Covered', value: 'Global', icon: Globe, badge: 'Live API' },
  { label: 'Portal Access', value: 'Always On', icon: Clock, badge: 'Free' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center animate-fade-in">
            <Badge variant="info" className="mb-4">
              Digital City Services
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Welcome to Your
              <span className="block bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                Smart City Portal
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Access essential city services, live weather, Sri Lankan emergency contacts,
              and global city information in one centralized platform.
            </p>

            {/* Global City Search Bar */}
            <CitySearchBar />

            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/cities">
                <Button variant="outline" size="lg" className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Explore Cities Worldwide
                </Button>
              </Link>
              <Link href="/sri-lanka">
                <Button variant="outline" size="lg" className="flex items-center gap-2">
                  <Compass className="h-5 w-5" />
                  Sri Lanka Guide
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="ghost" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} hover className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-2">
                    <stat.icon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {stat.label}
                  </div>
                  <Badge variant="success" className="text-xs">
                    {stat.badge}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              City Services
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Quick access to all essential city information and services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Link key={index} href={service.href}>
                <Card hover className="h-full cursor-pointer group">
                  <CardHeader>
                    <div className={`w-12 h-12 ${service.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <service.icon className={`h-6 w-6 ${service.color}`} />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-sm text-primary-600 dark:text-primary-400 font-medium group-hover:underline">
                      View Details →
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Alerts Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between flex-wrap gap-2">
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                Important Alerts
              </CardTitle>
              <Link href="/news" className="text-sm text-primary-600 dark:text-primary-400 hover:underline">
                View all notices →
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <Badge variant="warning">Traffic</Badge>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Peak-hour congestion on Galle Road and Colombo Fort approaches (7:30 AM - 9:30 AM).
                  </p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Badge variant="info">Transit</Badge>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    SLTB express bus services operating between Colombo, Galle, and Kandy.
                  </p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <Badge variant="success">Service</Badge>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Check the Public Services page for weekly waste collection zones and utility contacts.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
