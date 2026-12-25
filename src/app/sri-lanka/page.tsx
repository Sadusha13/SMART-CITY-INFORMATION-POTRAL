import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Globe, Landmark, Compass } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

const quickFacts = [
  { label: 'Capitals', value: 'Sri Jayawardenepura Kotte (Administrative), Colombo (Commercial)' },
  { label: 'Population', value: '~22 million' },
  { label: 'Official Languages', value: 'Sinhala, Tamil' },
  { label: 'Currency', value: 'Sri Lankan Rupee (LKR)' },
  { label: 'Time Zone', value: 'GMT+5:30 (Asia/Colombo)' },
]

const majorCities = ['Colombo', 'Kandy', 'Galle', 'Jaffna', 'Anuradhapura']

const landmarks = [
  'Sigiriya Rock Fortress',
  'Temple of the Tooth (Kandy)',
  'Galle Fort',
  'Yala National Park',
  "Adam's Peak (Sri Pada)",
]

export default function SriLankaPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 animate-fade-in">
          <Badge variant="info" className="mb-4">National Overview</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            🇱🇰 Sri Lanka
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Sri Lanka, known as the &ldquo;Pearl of the Indian Ocean,&rdquo; is an island nation with a rich cultural heritage, diverse landscapes, and growing smart-city initiatives.
          </p>
          <div className="mt-6 flex justify-center">
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/1/11/Flag_of_Sri_Lanka.svg"
              alt="Flag of Sri Lanka"
              width={144}
              height={72}
              className="rounded-lg shadow border border-gray-200 dark:border-gray-700"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary-600" />
                Quick Facts
              </CardTitle>
              <CardDescription>Key country information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-gray-100 dark:border-gray-700 pb-2 last:border-0">
                  <span className="text-gray-500 dark:text-gray-400 font-medium">{fact.label}</span>
                  <span className="text-gray-900 dark:text-white font-semibold sm:text-right">{fact.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-green-600" />
                  Major Cities
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {majorCities.map((city) => (
                  <Link key={city} href={`/cities?q=${encodeURIComponent(city)}`}>
                    <Badge variant="info" className="px-3 py-1 text-sm cursor-pointer hover:opacity-80">
                      {city}
                    </Badge>
                  </Link>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Landmark className="h-5 w-5 text-purple-600" />
                  Famous Landmarks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1.5 text-sm text-gray-700 dark:text-gray-300 list-disc list-inside">
                  {landmarks.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between flex-wrap gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Compass className="h-5 w-5 text-orange-600" />
                Sri Lanka Map
              </CardTitle>
              <CardDescription>Explore island geography or open the interactive Colombo city map</CardDescription>
            </div>
            <div className="flex gap-2">
              <Link href="/weather">
                <Button variant="outline" size="sm">Sri Lanka Weather</Button>
              </Link>
              <Link href="/map">
                <Button size="sm">Colombo City Map</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <iframe
              title="Sri Lanka Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=79.6%2C5.8%2C82.0%2C9.9&layer=mapnik"
              className="w-full h-80 rounded-lg border border-gray-200 dark:border-gray-700"
              allowFullScreen
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
