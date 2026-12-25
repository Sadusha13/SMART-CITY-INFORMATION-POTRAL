'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Bot,
  MessageCircle,
  X,
  Send,
  Paperclip,
  Mic,
  MicOff,
  RotateCcw,
  Trash2,
  HelpCircle,
  Settings,
  ChevronDown,
  Sparkles,
} from 'lucide-react'

interface AttachmentFile {
  data: string
  mimeType: string
  previewUrl: string
}

interface ChatMessage {
  id: string
  role: 'user' | 'model'
  text: string
  attachment?: AttachmentFile
  link?: { label: string; href: string }
  isError?: boolean
}

interface SpeechRecognitionInstance {
  lang: string
  interimResults: boolean
  continuous: boolean
  start: () => void
  stop: () => void
  addEventListener: (event: string, cb: (e: unknown) => void) => void
}

const WELCOME_TEXT =
  "Hello! I'm your Smart City AI Assistant. Ask me about Sri Lanka emergency numbers, live weather, Colombo transit routes, public services, or any city worldwide."

const QUICK_PROMPTS = [
  'Emergency numbers',
  'Weather in Colombo',
  'Bus & train routes',
  'Waste schedule',
]

const CITY_COORDS: Record<string, { lat: number; lon: number; label: string }> = {
  colombo: { lat: 6.9271, lon: 79.8612, label: 'Colombo' },
  kandy: { lat: 7.2906, lon: 80.6337, label: 'Kandy' },
  galle: { lat: 6.0535, lon: 80.221, label: 'Galle' },
  jaffna: { lat: 9.6615, lon: 80.0255, label: 'Jaffna' },
  anuradhapura: { lat: 8.3114, lon: 80.4037, label: 'Anuradhapura' },
}

const HELP_TEXT = `Here is how to use the Smart City Assistant:

• Type a question and press Enter to send (Shift+Enter for a new line)
• Try quick topics like Emergency numbers, Colombo weather, or Bus routes
• Click the gear icon to optionally connect a Gemini API key for full AI + image chat
• Use the mic button for voice input (Chrome/Edge)
• Use New Chat to reset or Clear to empty the window`

const SYSTEM_INSTRUCTION =
  'You are the Smart City Information Portal assistant (focused on Sri Lanka and global cities). Give concise, accurate, helpful answers. Key Sri Lanka emergency numbers: Police 119, Suwa Seriya Ambulance 1990, Fire & Rescue 110, Disaster Management 117. Utilities: CEB 1987, Water Board 1939.'

function weatherLabel(code: number): string {
  if (code === 0) return 'Clear Sky'
  if (code <= 2) return 'Partly Cloudy'
  if (code === 3) return 'Overcast'
  if (code >= 51 && code <= 67) return 'Rainy'
  if (code >= 80) return 'Showers / Storm'
  return 'Partly Cloudy'
}

async function builtInCityReply(
  input: string
): Promise<{ text: string; link?: { label: string; href: string } }> {
  const q = input.toLowerCase().trim()

  if (/(emerg|police|ambulance|fire|119|1990|110|117|hospital)/.test(q)) {
    return {
      text:
        'Sri Lanka 24/7 Emergency Numbers:\n' +
        '• Police: 119\n' +
        '• Suwa Seriya Ambulance: 1990\n' +
        '• Fire & Rescue: 110\n' +
        '• Disaster Management: 117\n' +
        '• National Hospital Colombo: +94 11 269 1111',
      link: { label: 'Open Emergency Services', href: '/emergency' },
    }
  }

  if (/(weather|temp|rain|forecast|climate|uv)/.test(q)) {
    const matchedKey = Object.keys(CITY_COORDS).find((c) => q.includes(c)) || 'colombo'
    const city = CITY_COORDS[matchedKey]
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=Asia%2FColombo`
      )
      if (res.ok) {
        const data = await res.json()
        if (data.current) {
          return {
            text:
              `Live weather in ${city.label}:\n` +
              `• Temperature: ${Math.round(data.current.temperature_2m)}°C (${weatherLabel(Number(data.current.weather_code ?? 0))})\n` +
              `• Humidity: ${data.current.relative_humidity_2m}%\n` +
              `• Wind: ${data.current.wind_speed_10m} km/h`,
            link: { label: 'View 7-Day Weather', href: '/weather' },
          }
        }
      }
    } catch {
      // Fallback below if offline
    }
    return {
      text: 'You can view current conditions, hourly temperatures, UV index, and 7-day forecasts for Colombo, Kandy, Galle, Jaffna, and Anuradhapura on the Weather page.',
      link: { label: 'Open Weather Page', href: '/weather' },
    }
  }

  if (/(bus|train|traffic|transport|route|commute|sltb)/.test(q)) {
    return {
      text:
        'Major Colombo transit options:\n' +
        '• Bus 100 (Colombo – Galle), 101 (Colombo – Kandy), 138 (Maharagama), 400 (Negombo), EX-1 (Expressway)\n' +
        '• Trains from Colombo Fort: Coastal, Main, Northern & Puttalam lines\n' +
        '• Peak traffic hours: 7:00–9:30 AM & 5:00–7:30 PM',
      link: { label: 'Open Transportation', href: '/transportation' },
    }
  }

  if (/(waste|garbage|trash|recycl|electric|ceb|water|utility|bill|municipal|office)/.test(q)) {
    return {
      text:
        'Public Services & Utilities:\n' +
        '• Waste pickup: Mon (General), Wed (Recyclables), Fri (Organic), Sat (Bulky)\n' +
        '• CEB Fault Hotline: 1987\n' +
        '• Water Board Hotline: 1939',
      link: { label: 'Open Public Services', href: '/services' },
    }
  }

  if (/(map|location|direction|park|library|mall|school)/.test(q)) {
    return {
      text: 'Use the Interactive City Map to explore Colombo hospitals, schools, transit hubs, parks, save favorites, and get OpenStreetMap directions.',
      link: { label: 'Open City Map', href: '/map' },
    }
  }

  if (/(news|event|alert|notice|announcement)/.test(q)) {
    return {
      text: 'Check the City News page for active traffic/water notices, municipal updates, and upcoming Colombo & Kandy events.',
      link: { label: 'Open City News', href: '/news' },
    }
  }

  if (/(contact|support|email|phone|faq)/.test(q)) {
    return {
      text: 'You can reach portal support at +94 783839119 or nilupulxzx13133@gmail.com, or submit an inquiry via the Contact form.',
      link: { label: 'Open Contact Page', href: '/contact' },
    }
  }

  if (/(sri lanka|colombo|kandy|sigiriya|landmark|capital)/.test(q)) {
    return {
      text: 'Sri Lanka (GMT+5:30, LKR) has Sri Jayawardenepura Kotte as its administrative capital and Colombo as its commercial capital. Explore landmarks, facts, and major cities on our Sri Lanka guide.',
      link: { label: 'Open Sri Lanka Guide', href: '/sri-lanka' },
    }
  }

  return {
    text:
      'I can help with Sri Lanka emergency numbers, live city weather, bus & train routes, waste schedules, utilities, and exploring cities worldwide. For open-ended AI chat or image analysis, click the gear icon above to add a Gemini API key (or configure a chat proxy).',
    link: { label: 'Explore Cities Worldwide', href: '/cities' },
  }
}

export default function CityChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', role: 'model', text: WELCOME_TEXT },
  ])
  const [input, setInput] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const [attachment, setAttachment] = useState<AttachmentFile | null>(null)
  const [customApiKey, setCustomApiKey] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [voiceSupported, setVoiceSupported] = useState(false)

  const chatBodyRef = useRef<HTMLDivElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)

  const proxyUrl = process.env.NEXT_PUBLIC_CHAT_API_URL || ''
  const geminiEnabled = Boolean(proxyUrl || customApiKey.trim())

  useEffect(() => {
    try {
      const savedKey = sessionStorage.getItem('smartcity_gemini_key')
      if (savedKey) setCustomApiKey(savedKey)
    } catch {
      // Ignore storage access errors
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance
    }
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition
    if (SpeechRec) {
      setVoiceSupported(true)
      const rec = new SpeechRec()
      rec.lang = 'en-US'
      rec.interimResults = true
      rec.continuous = false

      rec.addEventListener('start', () => setIsListening(true))
      rec.addEventListener('end', () => setIsListening(false))
      rec.addEventListener('error', () => setIsListening(false))
      rec.addEventListener('result', (ev: unknown) => {
        const e = ev as { results: ArrayLike<{ 0: { transcript: string } }> }
        const transcript = Array.from(e.results)
          .map((r) => r[0].transcript)
          .join('')
        setInput(transcript)
      })
      recognitionRef.current = rec
    }
  }, [])

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight
    }
  }, [messages, isThinking, isOpen])

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }, [input])

  const toggleVoice = () => {
    const rec = recognitionRef.current
    if (!rec) return
    try {
      if (isListening) {
        rec.stop()
      } else {
        rec.start()
      }
    } catch {
      setIsListening(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.size > 4 * 1024 * 1024) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'model',
          text: 'Please choose an image smaller than 4 MB.',
          isError: true,
        },
      ])
      return
    }
    const reader = new FileReader()
    reader.onload = (ev) => {
      const result = ev.target?.result
      if (typeof result !== 'string') return
      const base64 = result.split(',')[1]
      if (!base64) return
      setAttachment({
        data: base64,
        mimeType: file.type || 'image/png',
        previewUrl: result,
      })
    }
    reader.readAsDataURL(file)
  }

  const sendMessage = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim()
    if ((!text && !attachment) || isThinking) return

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: text || 'Please analyze this image.',
      attachment: attachment ?? undefined,
    }

    const updatedHistory = [...messages, userMsg]
    setMessages(updatedHistory)
    setInput('')
    setAttachment(null)
    setIsThinking(true)

    try {
      if (geminiEnabled) {
        const contents = updatedHistory
          .filter((m) => m.id !== 'welcome' && !m.isError)
          .map((m) => ({
            role: m.role,
            parts: [
              { text: m.text },
              ...(m.attachment
                ? [{ inline_data: { data: m.attachment.data, mime_type: m.attachment.mimeType } }]
                : []),
            ],
          }))

        const endpoint = proxyUrl
          ? proxyUrl
          : `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(customApiKey.trim())}`

        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
            contents,
          }),
        })
        const data = await res.json()
        if (!res.ok) {
          throw new Error(data.error?.message || `API request failed (${res.status})`)
        }
        const replyText: string =
          data.candidates?.[0]?.content?.parts?.[0]?.text?.replace(/\*\*(.*?)\*\*/g, '$1').trim() ||
          data.reply ||
          ''
        if (!replyText) {
          throw new Error('Empty response from AI model.')
        }
        setMessages((prev) => [
          ...prev,
          { id: `bot-${Date.now()}`, role: 'model', text: replyText },
        ])
      } else {
        if (userMsg.attachment) {
          setMessages((prev) => [
            ...prev,
            {
              id: `bot-${Date.now()}`,
              role: 'model',
              text: 'Image analysis requires Gemini AI mode. Click the gear icon in the chat header to enter your Gemini API key.',
            },
          ])
        } else {
          const reply = await builtInCityReply(userMsg.text)
          setMessages((prev) => [
            ...prev,
            {
              id: `bot-${Date.now()}`,
              role: 'model',
              text: reply.text,
              link: reply.link,
            },
          ])
        }
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'model',
          text: `Error: ${(err as Error).message}`,
          isError: true,
        },
      ])
    } finally {
      setIsThinking(false)
    }
  }

  const handleNewChat = () => {
    setMessages([{ id: 'welcome', role: 'model', text: WELCOME_TEXT }])
    setInput('')
    setAttachment(null)
  }

  const handleClear = () => {
    setMessages([])
    setAttachment(null)
  }

  const handleHelp = () => {
    setMessages((prev) => [
      ...prev,
      { id: `help-${Date.now()}`, role: 'model', text: HELP_TEXT },
    ])
  }

  const saveKey = (val: string) => {
    setCustomApiKey(val)
    try {
      if (val.trim()) {
        sessionStorage.setItem('smartcity_gemini_key', val.trim())
      } else {
        sessionStorage.removeItem('smartcity_gemini_key')
      }
    } catch {
      // Ignore storage access errors
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Popup */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Smart City AI Assistant"
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[390px] h-[540px] max-h-[80vh] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slide-up"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold leading-tight">Smart City Assistant</h2>
                <p className="text-[11px] text-blue-100 flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  {geminiEnabled ? 'Gemini AI Mode' : 'Built-in City Guide'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowSettings((prev) => !prev)}
                className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="AI settings"
                title="Configure Gemini API key"
              >
                <Settings className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="Close chat"
              >
                <ChevronDown className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Optional Gemini Key Panel */}
          {showSettings && (
            <div className="p-3 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-800 dark:text-gray-200">
                  Optional Gemini AI Key (Session Only)
                </span>
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  aria-label="Close settings"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <input
                type="password"
                value={customApiKey}
                onChange={(e) => saveKey(e.target.value)}
                placeholder="Paste Google Gemini API key (never saved to GitHub)..."
                aria-label="Google Gemini API key"
                className="w-full px-2.5 py-1.5 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
              />
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Leave blank to use the free built-in Smart City assistant + live Open-Meteo weather.
              </p>
            </div>
          )}

          {/* Chat Body */}
          <div ref={chatBodyRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <p className="text-center text-xs text-gray-400 py-8">
                Chat cleared. Ask a question or choose a quick topic below.
              </p>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'model' && (
                  <div className="w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="h-4 w-4" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-primary-600 text-white rounded-br-sm'
                      : msg.isError
                        ? 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 rounded-bl-sm'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-bl-sm'
                  }`}
                >
                  {msg.attachment && (
                    <div className="mb-2">
                      <Image
                        src={msg.attachment.previewUrl}
                        alt="Uploaded attachment"
                        width={180}
                        height={140}
                        unoptimized
                        className="rounded-lg max-h-36 w-auto object-cover"
                      />
                    </div>
                  )}
                  <p>{msg.text}</p>
                  {msg.link && (
                    <Link
                      href={msg.link.href}
                      onClick={() => setIsOpen(false)}
                      className="inline-block mt-2 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      {msg.link.label} →
                    </Link>
                  )}
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-2.5 flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce [animation-delay:150ms]" />
                  <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}

            {/* Quick Prompts on initial view */}
            {messages.length <= 1 && !isThinking && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="text-xs px-2.5 py-1.5 rounded-full border border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/40 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-3 bg-white dark:bg-gray-900">
            {attachment && (
              <div className="mb-2 flex items-center gap-2">
                <div className="relative">
                  <Image
                    src={attachment.previewUrl}
                    alt="Attachment preview"
                    width={40}
                    height={40}
                    unoptimized
                    className="w-10 h-10 rounded-lg object-cover border border-gray-300 dark:border-gray-600"
                  />
                  <button
                    type="button"
                    onClick={() => setAttachment(null)}
                    aria-label="Remove attachment"
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-600 text-white flex items-center justify-center"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">Image attached</span>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault()
                sendMessage()
              }}
              className="flex items-end gap-1.5 border border-gray-300 dark:border-gray-600 rounded-2xl px-3 py-1.5 bg-gray-50 dark:bg-gray-800 focus-within:ring-2 focus-within:ring-primary-500"
            >
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    sendMessage()
                  }
                }}
                placeholder="Ask about city services..."
                aria-label="Chat message"
                className="flex-1 bg-transparent resize-none outline-none text-sm py-1.5 text-gray-900 dark:text-white max-h-[120px]"
              />

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-1.5 rounded-full text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
                aria-label="Attach image"
                title="Attach image (Gemini AI mode)"
              >
                <Paperclip className="h-4 w-4" />
              </button>

              {voiceSupported && (
                <button
                  type="button"
                  onClick={toggleVoice}
                  className={`p-1.5 rounded-full transition-colors ${
                    isListening
                      ? 'bg-red-600 text-white animate-pulse'
                      : 'text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400'
                  }`}
                  aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </button>
              )}

              <button
                type="submit"
                disabled={(!input.trim() && !attachment) || isThinking}
                className="p-1.5 rounded-full bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            <div className="grid grid-cols-3 gap-2 mt-2">
              <button
                type="button"
                onClick={handleNewChat}
                className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg border border-gray-200 dark:border-gray-700 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                New chat
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg border border-gray-200 dark:border-gray-700 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
              <button
                type="button"
                onClick={handleHelp}
                className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg border border-gray-200 dark:border-gray-700 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                Help
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Smart City Assistant' : 'Open Smart City Assistant'}
        aria-expanded={isOpen}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg hover:scale-105 active:scale-95 transition-transform"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  )
}
