'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Send, MessageSquare, Globe, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Button from '@/components/ui/Button'

const contactMethods = [
  {
    icon: Phone,
    title: 'Phone',
    value: '+94 783839119',
    href: 'tel:+94783839119',
    description: 'Mon-Fri, 9 AM - 5 PM',
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'nilupulxzx13133@gmail.com',
    href: 'mailto:nilupulxzx13133@gmail.com',
    description: 'We reply within 24 hours',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
  },
  {
    icon: MapPin,
    title: 'Address',
    value: 'No. 13/9, Basil Boarding House, Rathmalana',
    href: null,
    description: 'Visit us during office hours',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
  },
]

const departments = [
  { name: 'Technical Support', email: 'nilupulxzx13133@gmail.com?subject=Technical%20Support' },
  { name: 'General Inquiries', email: 'nilupulxzx13133@gmail.com?subject=General%20Inquiry' },
  { name: 'Feedback & Suggestions', email: 'nilupulxzx13133@gmail.com?subject=Portal%20Feedback' },
]

const faqs = [
  {
    q: 'How do I check live weather for any city?',
    a: 'Visit the Explore Cities page to search any city worldwide, or open the Weather page for Sri Lankan city forecasts powered by Open-Meteo.',
  },
  {
    q: 'What are the emergency numbers in Sri Lanka?',
    a: 'Dial 119 for Police, 1990 for Suwa Seriya Ambulance, 110 for Fire & Rescue, and 117 for Disaster Management.',
  },
  {
    q: 'Are saved map favorites and route reminders stored online?',
    a: 'Favorites and reminders are saved directly in your browser using localStorage so they stay private and available without signing in.',
  },
]

export default function ContactPage() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [submittedTicket, setSubmittedTicket] = useState<{ id: string; name: string; subject: string } | null>(null)
  const [showFaq, setShowFaq] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !subject || !message.trim()) {
      return
    }
    const ticketId = `MSG-${Math.floor(10000 + Math.random() * 90000)}`
    setSubmittedTicket({
      id: ticketId,
      name: `${firstName.trim()} ${lastName.trim()}`,
      subject,
    })
    setFirstName('')
    setLastName('')
    setEmail('')
    setPhone('')
    setSubject('')
    setMessage('')
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center animate-fade-in">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Have questions or feedback? We&apos;re here to help. Reach out to us through any of the channels below.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method) => (
            <Card key={method.title} hover className="text-center">
              <CardHeader>
                <div className={`w-16 h-16 ${method.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <method.icon className={`h-8 w-8 ${method.color}`} />
                </div>
                <CardTitle className="text-xl">{method.title}</CardTitle>
              </CardHeader>
              <CardContent>
                {method.href ? (
                  <a
                    href={method.href}
                    className="block font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 mb-2 break-all"
                  >
                    {method.value}
                  </a>
                ) : (
                  <p className="font-semibold text-gray-900 dark:text-white mb-2">
                    {method.value}
                  </p>
                )}
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {method.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <MessageSquare className="h-6 w-6 text-primary-600" />
                  Send us a Message
                </CardTitle>
                <CardDescription>
                  Fill out the form below and we&apos;ll get back to you as soon as possible
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submittedTicket ? (
                  <div className="p-6 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-center space-y-3">
                    <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto" />
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      Message Received!
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Thank you, <strong>{submittedTicket.name}</strong>. Your inquiry ({submittedTicket.subject}) has been logged under reference{' '}
                      <strong>{submittedTicket.id}</strong>.
                    </p>
                    <Button variant="outline" size="sm" onClick={() => setSubmittedTicket(null)}>
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          First Name *
                        </label>
                        <input
                          id="firstName"
                          type="text"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="Kasun"
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Last Name *
                        </label>
                        <input
                          id="lastName"
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Perera"
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+94 7X XXX XXXX"
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        required
                      >
                        <option value="">Select a subject</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Technical Support">Technical Support</option>
                        <option value="Feedback">Feedback</option>
                        <option value="Emergency Services">Emergency Services</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        rows={6}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your message here..."
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      <Send className="h-5 w-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Departments */}
            <Card>
              <CardHeader>
                <CardTitle>Departments</CardTitle>
                <CardDescription>Direct email contacts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {departments.map((dept) => (
                    <div key={dept.name} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                      <h4 className="font-medium text-sm text-gray-900 dark:text-white mb-1">
                        {dept.name}
                      </h4>
                      <a
                        href={`mailto:${dept.email}`}
                        className="text-xs text-primary-600 dark:text-primary-400 hover:underline"
                      >
                        nilupulxzx13133@gmail.com
                      </a>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Office Hours */}
            <Card>
              <CardHeader>
                <CardTitle>Office Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Monday - Friday</span>
                    <span className="font-semibold text-gray-900 dark:text-white">9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Saturday</span>
                    <span className="font-semibold text-gray-900 dark:text-white">10:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Sunday</span>
                    <span className="font-semibold text-gray-900 dark:text-white">Closed</span>
                  </div>
                  <div className="pt-3 mt-3 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Emergency services available 24/7
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary-600" />
                  Connect With Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <a href="https://www.linkedin.com/in/sadusha-nilupul13/" target="_blank" rel="noopener noreferrer" className="block">
                    <Button className="w-full justify-start" variant="outline" size="sm">
                      💼 LinkedIn
                    </Button>
                  </a>
                  <a href="https://github.com/Sadusha13" target="_blank" rel="noopener noreferrer" className="block">
                    <Button className="w-full justify-start" variant="outline" size="sm">
                      💻 GitHub
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* FAQ Section */}
            <Card className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-900 border-primary-200 dark:border-gray-700">
              <CardContent className="pt-6 text-center">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Need Quick Answers?
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Check out our FAQ section for common questions
                </p>
                <Button variant="outline" size="sm" onClick={() => setShowFaq((prev) => !prev)}>
                  {showFaq ? (
                    <>
                      Hide FAQ <ChevronUp className="h-4 w-4 ml-1" />
                    </>
                  ) : (
                    <>
                      View FAQ <ChevronDown className="h-4 w-4 ml-1" />
                    </>
                  )}
                </Button>

                {showFaq && (
                  <div className="mt-4 space-y-3 text-left">
                    {faqs.map((item) => (
                      <div key={item.q} className="p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                        <h4 className="text-xs font-semibold text-gray-900 dark:text-white mb-1">{item.q}</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{item.a}</p>
                      </div>
                    ))}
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
