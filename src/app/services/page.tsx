'use client'

import { useState, useEffect } from 'react'
import { Trash2, Zap, Droplet, Building2, Clock, Phone, MapPin, CheckCircle2, X } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

interface ServiceRecord {
  id: string
  type: 'Utility Payment' | 'Issue Report' | 'Service Request'
  detail: string
  createdAt: string
}

const wasteSchedule = [
  { day: 'Monday', type: 'General Waste', area: 'Zone A, B', time: '6:00 AM - 10:00 AM', color: 'bg-gray-500' },
  { day: 'Wednesday', type: 'Recyclables', area: 'Zone A, B, C', time: '6:00 AM - 10:00 AM', color: 'bg-green-500' },
  { day: 'Friday', type: 'Organic Waste', area: 'All Zones', time: '6:00 AM - 10:00 AM', color: 'bg-yellow-600' },
  { day: 'Saturday', type: 'Bulky Items', area: 'By Request', time: '8:00 AM - 2:00 PM', color: 'bg-blue-500' },
]

const utilities = [
  {
    name: 'Ceylon Electricity Board (CEB)',
    icon: Zap,
    color: 'text-yellow-600 dark:text-yellow-400',
    bgColor: 'bg-yellow-100 dark:bg-yellow-900/30',
    phone: '+94 11 232 4471',
    emergency: '1987',
    address: '50 Sir Chittampalam A. Gardiner Mawatha, Colombo 02',
    hours: 'Mon-Fri: 8:30 AM - 4:15 PM',
  },
  {
    name: 'National Water Supply & Drainage Board',
    icon: Droplet,
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    phone: '+94 11 263 8999',
    emergency: '1939',
    address: 'Galle Road, Ratmalana',
    hours: 'Mon-Fri: 8:30 AM - 4:15 PM',
  },
]

const governmentOffices = [
  {
    name: 'Colombo Municipal Council',
    department: 'Municipal Administration',
    phone: '+94 11 269 1191',
    address: 'Town Hall, Dr C.W.W. Kannangara Mawatha, Colombo 07',
    hours: 'Mon-Fri: 8:30 AM - 4:15 PM',
    services: ['Assessment Tax', 'Trade Licenses', 'Public Health'],
  },
  {
    name: 'Department of Registration of Persons',
    department: 'Civil & Identity Services',
    phone: '+94 11 522 6126',
    address: 'Suhurupaya, Battaramulla',
    hours: 'Mon-Fri: 8:30 AM - 4:00 PM',
    services: ['National ID', 'Verification', 'One-Day Service'],
  },
  {
    name: 'Urban Development Authority (UDA)',
    department: 'Urban Planning & Permits',
    phone: '+94 11 287 5916',
    address: 'Sethsiripaya, Battaramulla',
    hours: 'Mon-Fri: 8:30 AM - 4:15 PM',
    services: ['Building Permits', 'Zoning', 'Land Development'],
  },
]

const announcements = [
  { title: 'Sorted Recycling Guidelines Updated', date: '2 days ago' },
  { title: 'Water Supply Maintenance — Zone C', date: '5 days ago' },
  { title: 'CEB Online Bill Payment Portal Active', date: '1 week ago' },
]

type ActivePanel = 'pay' | 'report' | 'request' | 'history' | null

export default function ServicesPage() {
  const [activePanel, setActivePanel] = useState<ActivePanel>(null)
  const [accountRef, setAccountRef] = useState('')
  const [issueText, setIssueText] = useState('')
  const [requestServiceType, setRequestServiceType] = useState('Bulky Waste Pickup')
  const [history, setHistory] = useState<ServiceRecord[]>([])
  const [confirmation, setConfirmation] = useState('')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('smartcity_service_history')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) setHistory(parsed)
      }
    } catch {
      // Ignore storage errors
    }
  }, [])

  const addRecord = (type: ServiceRecord['type'], detail: string) => {
    const entry: ServiceRecord = {
      id: `SC-${Math.floor(100000 + Math.random() * 900000)}`,
      type,
      detail,
      createdAt: new Date().toLocaleString(),
    }
    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, 10)
      try {
        localStorage.setItem('smartcity_service_history', JSON.stringify(next))
      } catch {}
      return next
    })
    setConfirmation(`${type} recorded (Ref: ${entry.id}).`)
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Public Services
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Waste collection, utilities, and government office information
          </p>
        </div>

        {/* Waste Collection Schedule */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trash2 className="h-6 w-6 text-green-600" />
              Waste Collection Schedule
            </CardTitle>
            <CardDescription>Weekly pickup times for your area</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {wasteSchedule.map((schedule) => (
                <div
                  key={schedule.day}
                  className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-3 h-3 rounded-full ${schedule.color}`}></div>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {schedule.day}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="font-medium text-gray-900 dark:text-white">
                      {schedule.type}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <MapPin className="h-3 w-3" />
                      {schedule.area}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Clock className="h-3 w-3" />
                      {schedule.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                    Recycling Tips
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Please separate recyclables (paper, plastic, glass, metal) from general waste.
                    Clean and dry all items before disposal.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Utilities */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Utility Services</CardTitle>
                <CardDescription>Electricity and water service contacts in Sri Lanka</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {utilities.map((utility) => (
                    <div
                      key={utility.name}
                      className="p-6 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`w-12 h-12 ${utility.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <utility.icon className={`h-6 w-6 ${utility.color}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-xl text-gray-900 dark:text-white mb-1">
                            {utility.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {utility.hours}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-4 w-4 text-gray-500" />
                            <div>
                              <div className="text-gray-600 dark:text-gray-400">General</div>
                              <a
                                href={`tel:${utility.phone.replace(/\s+/g, '')}`}
                                className="font-semibold text-gray-900 dark:text-white hover:underline"
                              >
                                {utility.phone}
                              </a>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-4 w-4 text-red-500" />
                            <div>
                              <div className="text-gray-600 dark:text-gray-400">24/7 Fault Hotline</div>
                              <a
                                href={`tel:${utility.emergency}`}
                                className="font-semibold text-red-600 dark:text-red-400 hover:underline"
                              >
                                {utility.emergency}
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2 text-sm">
                          <MapPin className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-400">
                            {utility.address}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Service Announcements & Quick Actions */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Recent Updates</CardTitle>
                <CardDescription>Service announcements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {announcements.map((announcement) => (
                    <div
                      key={announcement.title}
                      className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800"
                    >
                      <div className="font-medium text-sm text-gray-900 dark:text-white mb-1">
                        {announcement.title}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {announcement.date}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
                <CardDescription>Log a utility reference, issue, or request</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  className="w-full justify-start"
                  variant={activePanel === 'pay' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setConfirmation('')
                    setActivePanel(activePanel === 'pay' ? null : 'pay')
                  }}
                >
                  Pay Utility Bill
                </Button>
                <Button
                  className="w-full justify-start"
                  variant={activePanel === 'report' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setConfirmation('')
                    setActivePanel(activePanel === 'report' ? null : 'report')
                  }}
                >
                  Report Issue
                </Button>
                <Button
                  className="w-full justify-start"
                  variant={activePanel === 'request' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setConfirmation('')
                    setActivePanel(activePanel === 'request' ? null : 'request')
                  }}
                >
                  Request Service
                </Button>
                <Button
                  className="w-full justify-start"
                  variant={activePanel === 'history' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setConfirmation('')
                    setActivePanel(activePanel === 'history' ? null : 'history')
                  }}
                >
                  View History ({history.length})
                </Button>

                {activePanel === 'pay' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (!accountRef.trim()) return
                      addRecord('Utility Payment', `Account #${accountRef.trim()}`)
                      setAccountRef('')
                    }}
                    className="mt-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 space-y-2"
                  >
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span>Log Utility Bill Reference</span>
                      <button type="button" onClick={() => setActivePanel(null)} aria-label="Close panel">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={accountRef}
                      onChange={(e) => setAccountRef(e.target.value)}
                      placeholder="CEB / Water Account No."
                      className="w-full px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      required
                    />
                    <Button type="submit" size="sm" className="w-full">
                      Record Payment Reference
                    </Button>
                  </form>
                )}

                {activePanel === 'report' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (!issueText.trim()) return
                      addRecord('Issue Report', issueText.trim())
                      setIssueText('')
                    }}
                    className="mt-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 space-y-2"
                  >
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span>Report Public Issue</span>
                      <button type="button" onClick={() => setActivePanel(null)} aria-label="Close panel">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={issueText}
                      onChange={(e) => setIssueText(e.target.value)}
                      placeholder="Streetlight outage, water leak, road damage..."
                      className="w-full px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
                      required
                    />
                    <Button type="submit" size="sm" className="w-full">
                      Submit Report
                    </Button>
                  </form>
                )}

                {activePanel === 'request' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      addRecord('Service Request', requestServiceType)
                    }}
                    className="mt-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 space-y-2"
                  >
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span>Request Municipal Service</span>
                      <button type="button" onClick={() => setActivePanel(null)} aria-label="Close panel">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <select
                      value={requestServiceType}
                      onChange={(e) => setRequestServiceType(e.target.value)}
                      className="w-full px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    >
                      <option value="Bulky Waste Pickup">Bulky Waste Pickup</option>
                      <option value="Tree Trimming Request">Tree Trimming Request</option>
                      <option value="Drain Cleaning">Drain Cleaning</option>
                      <option value="Streetlight Inspection">Streetlight Inspection</option>
                    </select>
                    <Button type="submit" size="sm" className="w-full">
                      Create Request
                    </Button>
                  </form>
                )}

                {activePanel === 'history' && (
                  <div className="mt-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 space-y-2 text-xs">
                    <div className="flex justify-between items-center font-semibold">
                      <span>Recent Activity</span>
                      <button type="button" onClick={() => setActivePanel(null)} aria-label="Close panel">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    {history.length === 0 ? (
                      <p className="text-gray-500">No requests recorded yet.</p>
                    ) : (
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {history.map((item) => (
                          <div key={item.id} className="p-2 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                            <div className="font-semibold text-primary-600 dark:text-primary-400">
                              {item.id} • {item.type}
                            </div>
                            <div className="text-gray-700 dark:text-gray-300">{item.detail}</div>
                            <div className="text-gray-400 text-[10px]">{item.createdAt}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {confirmation && (
                  <div className="mt-2 p-2.5 rounded-md bg-green-50 dark:bg-green-900/20 text-xs text-green-800 dark:text-green-300">
                    {confirmation}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Government Offices */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-purple-600" />
              Government Offices
            </CardTitle>
            <CardDescription>City administration and public service departments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {governmentOffices.map((office) => (
                <div
                  key={office.name}
                  className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">
                    {office.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {office.department}
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <a href={`tel:${office.phone.replace(/\s+/g, '')}`} className="text-gray-700 dark:text-gray-300 hover:underline">
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">{office.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-700 dark:text-gray-300">{office.hours}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">
                      SERVICES
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {office.services.map((service) => (
                        <Badge key={service} variant="default" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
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
