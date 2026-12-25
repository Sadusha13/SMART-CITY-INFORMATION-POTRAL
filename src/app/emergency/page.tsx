import { Phone, MapPin, Clock, AlertCircle, Hospital, ShieldAlert, Flame, Ambulance } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'

const emergencyServices = [
  {
    name: 'Sri Lanka Police',
    icon: ShieldAlert,
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    phone: '119',
    alternatePhone: '011-2421111',
    address: 'Police Headquarters, Colombo 01',
    availability: '24/7',
    description: 'Emergency law enforcement and public safety services in Sri Lanka',
  },
  {
    name: 'Fire & Rescue',
    icon: Flame,
    color: 'text-red-600 dark:text-red-400',
    bgColor: 'bg-red-100 dark:bg-red-900/30',
    phone: '110',
    alternatePhone: '011-2422222',
    address: 'Fire Service Headquarters, Colombo 10',
    availability: '24/7',
    description: 'Fire emergency response and rescue services in Sri Lanka',
  },
  {
    name: 'Suwa Seriya Ambulance',
    icon: Ambulance,
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    phone: '1990',
    alternatePhone: '011-3091990',
    address: 'Island-wide Free Emergency Ambulance',
    availability: '24/7',
    description: 'Free pre-hospital care and emergency ambulance service across Sri Lanka',
  },
  {
    name: 'Disaster Management Centre',
    icon: AlertCircle,
    color: 'text-yellow-600 dark:text-yellow-400',
    bgColor: 'bg-yellow-100 dark:bg-yellow-900/30',
    phone: '117',
    alternatePhone: '011-2136136',
    address: 'Vidya Mawatha, Colombo 07',
    availability: '24/7',
    description: 'National disaster warning and crisis response coordination',
  },
]

const hospitals = [
  {
    name: 'National Hospital of Sri Lanka',
    specialty: 'General, Trauma & Emergency',
    phone: '+94 11 269 1111',
    address: 'Regent Street, Colombo 07',
    lat: 6.9189,
    lng: 79.8690,
    status: '24/7 ER',
  },
  {
    name: 'Colombo South Teaching Hospital',
    specialty: 'Emergency & General Care',
    phone: '+94 11 276 3261',
    address: 'Hospital Road, Kalubowila, Dehiwala',
    lat: 6.8669,
    lng: 79.8763,
    status: '24/7 ER',
  },
  {
    name: 'Lady Ridgeway Hospital for Children',
    specialty: 'Pediatrics',
    phone: '+94 11 269 3711',
    address: 'Dr Danister De Silva Mawatha, Colombo 08',
    lat: 6.9175,
    lng: 79.8774,
    status: '24/7 ER',
  },
  {
    name: 'Sri Jayewardenepura General Hospital',
    specialty: 'Tertiary Care & Surgery',
    phone: '+94 11 277 8610',
    address: 'Thalapathpitiya, Nugegoda',
    lat: 6.8673,
    lng: 79.9275,
    status: '24/7 ER',
  },
]

const hotlines = [
  { name: 'National Poisons Info Centre', number: '011-2686143', tel: '+94112686143' },
  { name: 'Mental Health Helpline (NIMH)', number: '1926', tel: '1926' },
  { name: 'Child Protection Helpline', number: '1929', tel: '1929' },
  { name: 'Women’s Helpline', number: '1938', tel: '1938' },
  { name: 'Tourist Police Colombo', number: '011-2421052', tel: '+94112421052' },
]

export default function EmergencyPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Emergency Services
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Quick access to Sri Lankan emergency contacts, hospitals, and 24/7 helplines
          </p>
        </div>

        {/* Emergency Alert */}
        <Card className="mb-8 border-l-4 border-l-red-500 bg-red-50 dark:bg-red-900/20">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-6 w-6 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-red-900 dark:text-red-300 mb-1 text-lg">
                  Sri Lanka Emergency Numbers: 119 (Police) • 1990 (Ambulance) • 110 (Fire)
                </h3>
                <p className="text-sm text-red-800 dark:text-red-400">
                  For immediate life-threatening emergencies in Sri Lanka, dial <strong>119</strong> for Police or{' '}
                  <strong>1990</strong> for Suwa Seriya Ambulance right away.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Emergency Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {emergencyServices.map((service) => (
            <Card key={service.name} hover className="h-full flex flex-col">
              <CardHeader>
                <div className={`w-16 h-16 ${service.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                  <service.icon className={`h-8 w-8 ${service.color}`} />
                </div>
                <CardTitle className="text-xl mb-2">{service.name}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-500 flex-shrink-0" />
                    <div>
                      <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                        {service.phone}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Alt: {service.alternatePhone}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>{service.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <Badge variant="success">{service.availability}</Badge>
                  </div>
                </div>
                <a
                  href={`tel:${service.phone}`}
                  className="mt-4 w-full inline-flex items-center justify-center font-medium rounded-md px-4 py-2 text-base bg-red-600 text-white hover:bg-red-700 transition-colors"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call {service.phone}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Hospitals & Medical Centers */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hospital className="h-6 w-6 text-green-600" />
                  Major Hospitals
                </CardTitle>
                <CardDescription>Emergency medical facilities in Colombo &amp; suburbs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {hospitals.map((hospital) => (
                    <div
                      key={hospital.name}
                      className="flex flex-wrap items-start justify-between gap-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex-1 min-w-[220px]">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {hospital.name}
                          </h3>
                          <Badge variant="success">{hospital.status}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {hospital.specialty}
                        </p>
                        <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center gap-2">
                            <Phone className="h-3.5 w-3.5" />
                            <a href={`tel:${hospital.phone.replace(/\s+/g, '')}`} className="hover:underline">
                              {hospital.phone}
                            </a>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-3.5 w-3.5" />
                            {hospital.address}
                          </div>
                        </div>
                      </div>
                      <a
                        href={`https://www.openstreetmap.org/directions?to=${hospital.lat}%2C${hospital.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center font-medium rounded-md px-3 py-1.5 text-sm border-2 border-primary-600 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                      >
                        <MapPin className="h-4 w-4 mr-1" />
                        Navigate
                      </a>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Helplines Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Important Hotlines</CardTitle>
                <CardDescription>24/7 national support services</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {hotlines.map((hotline) => (
                    <a
                      key={hotline.name}
                      href={`tel:${hotline.tel}`}
                      className="block p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className="font-medium text-sm text-gray-900 dark:text-white mb-1">
                        {hotline.name}
                      </div>
                      <div className="text-sm text-primary-600 dark:text-primary-400 font-semibold">
                        {hotline.number}
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Safety Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-primary-600 mt-0.5">•</span>
                    <span>Stay calm in emergencies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-600 mt-0.5">•</span>
                    <span>Know your exact location and nearest landmark</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-600 mt-0.5">•</span>
                    <span>Keep 119, 1990, and 110 saved in speed dial</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-600 mt-0.5">•</span>
                    <span>Have a basic first aid kit ready</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
