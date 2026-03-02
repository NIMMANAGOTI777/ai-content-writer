import { useState } from 'react'
import axios from 'axios'

const TONE_OPTIONS = [
  'Gen Z', 'Premium', 'Elite', 'Serious', 'Hype',
  'Tech', 'Startup', 'Innovation', 'Minimal'
]

const CONTENT_TYPES = [
  { id: 'storyIdeas', label: 'Story Ideas' },
  { id: 'reelIdeas', label: 'Reel Ideas' },
  { id: 'posterText', label: 'Poster Text' },
  { id: 'announcement', label: 'Announcement' },
  { id: 'carouselIdeas', label: 'Carousel Ideas' },
  { id: 'hooks', label: 'Hook Lines' },
  { id: 'cta', label: 'CTA Lines' },
  { id: 'seriesIdeas', label: 'Series Ideas' },
]

const DOMAINS = [
  '', 'Health', 'Education', 'Agriculture', 'Automation',
  'Sports', 'Sustainability', 'Transport', 'Safety',
  'Tourism', 'AI', 'Robotics', 'Hardware'
]

const SECTION_LABELS = {
  storyIdeas: '📸 Story Ideas',
  reelIdeas: '🎬 Reel Ideas',
  posterText: '🖼️ Poster Text',
  announcement: '📢 Announcements',
  carouselIdeas: '🎠 Carousel Ideas',
  hooks: '🪝 Hook Lines',
  cta: '🚀 CTA Lines',
  seriesIdeas: '📚 Series Ideas',
}

export default function App() {
  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState('Gen Z')
  const [selectedTypes, setSelectedTypes] = useState(['storyIdeas', 'reelIdeas', 'hooks', 'cta'])
  const [trendMode, setTrendMode] = useState(false)
  const [domain, setDomain] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [content, setContent] = useState(null)

  const toggleContentType = (id) => {
    setSelectedTypes(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    )
  }

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic to generate content.')
      return
    }
    if (selectedTypes.length === 0) {
      setError('Please select at least one content type.')
      return
    }
    setError('')
    setLoading(true)
    setContent(null)
    try {
      const response = await axios.post('/api/generate', {
        topic: topic.trim(),
        tone,
        contentTypes: selectedTypes,
        trendMode,
        domain,
      })
      if (response.data.success) {
        setContent(response.data.content)
      } else {
        setError(response.data.error || 'Failed to generate content.')
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to connect to the server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleRegenerate = () => {
    handleGenerate()
  }

  const handleClear = () => {
    setContent(null)
    setError('')
    setTopic('')
    setTone('Gen Z')
    setSelectedTypes(['storyIdeas', 'reelIdeas', 'hooks', 'cta'])
    setTrendMode(false)
    setDomain('')
  }

  const handleCopyAll = () => {
    if (!content) return
    const text = Object.entries(content)
      .map(([key, items]) => {
        const label = SECTION_LABELS[key] || key
        return `${label}\n${items.map((item, i) => `${i + 1}. ${item}`).join('\n')}`
      })
      .join('\n\n')
    navigator.clipboard.writeText(text)
  }

  const handleDownload = () => {
    if (!content) return
    const text = Object.entries(content)
      .map(([key, items]) => {
        const label = SECTION_LABELS[key] || key
        return `${label}\n${'='.repeat(30)}\n${items.map((item, i) => `${i + 1}. ${item}`).join('\n')}`
      })
      .join('\n\n')
    const blob = new Blob([`AI Content Planner\nTopic: ${topic}\nTone: ${tone}\n\n${text}`], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `content-plan-${topic.slice(0, 20).replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '')}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  const copySection = (key, items) => {
    const label = SECTION_LABELS[key] || key
    const text = `${label}\n${items.map((item, i) => `${i + 1}. ${item}`).join('\n')}`
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0f' }}>
      {/* Header */}
      <header className="text-center py-8 px-4">
        <h1 className="text-4xl md:text-5xl font-black mb-2" style={{
          background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          ⚡ AI Content Planner
        </h1>
        <p className="text-gray-400 text-lg">
          Generate viral social media content instantly with AI
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT PANEL - Inputs */}
          <div className="space-y-4">
            {/* Topic Input */}
            <div className="glass-card p-5">
              <label className="block text-sm font-semibold text-purple-400 mb-2 uppercase tracking-wider">
                📝 Topic
              </label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Hackathon Registration Open, Prize Pool ₹1L, Builders Only..."
                rows={3}
                className="w-full rounded-xl p-3 text-white text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(124,58,237,0.3)' }}
              />
            </div>

            {/* Tone Selector */}
            <div className="glass-card p-5">
              <label className="block text-sm font-semibold text-purple-400 mb-3 uppercase tracking-wider">
                🎭 Tone
              </label>
              <div className="flex flex-wrap gap-2">
                {TONE_OPTIONS.map(t => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                    style={{
                      background: tone === t ? 'linear-gradient(135deg, #7c3aed, #2563eb)' : 'rgba(255,255,255,0.05)',
                      border: tone === t ? '1px solid #7c3aed' : '1px solid rgba(255,255,255,0.1)',
                      color: tone === t ? 'white' : '#9ca3af',
                      boxShadow: tone === t ? '0 0 15px rgba(124,58,237,0.4)' : 'none',
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Content Type Selector */}
            <div className="glass-card p-5">
              <label className="block text-sm font-semibold text-purple-400 mb-3 uppercase tracking-wider">
                📋 Content Types
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CONTENT_TYPES.map(({ id, label }) => (
                  <label key={id} className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(id)}
                      onChange={() => toggleContentType(id)}
                      className="w-4 h-4 rounded accent-purple-500"
                    />
                    <span className="text-sm" style={{ color: selectedTypes.includes(id) ? '#c4b5fd' : '#9ca3af' }}>
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Trend Mode Toggle */}
            <div className="glass-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-semibold text-purple-400 uppercase tracking-wider">
                    🔥 Trend Mode
                  </label>
                  <p className="text-xs text-gray-500 mt-1">Include viral trending words &amp; phrases</p>
                </div>
                <button
                  onClick={() => setTrendMode(!trendMode)}
                  className="relative w-14 h-7 rounded-full transition-all duration-300"
                  style={{
                    background: trendMode ? 'linear-gradient(135deg, #7c3aed, #2563eb)' : 'rgba(255,255,255,0.1)',
                    boxShadow: trendMode ? '0 0 15px rgba(124,58,237,0.5)' : 'none',
                  }}
                >
                  <span
                    className="absolute top-0.5 w-6 h-6 bg-white rounded-full transition-all duration-300"
                    style={{ left: trendMode ? '30px' : '2px' }}
                  />
                </button>
              </div>
              {trendMode && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {['build mode', 'locked in', 'coming soon', 'execution mode', 'next level', 'AI', 'startup', 'innovation'].map(word => (
                    <span key={word} className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(124,58,237,0.2)', color: '#a78bfa', border: '1px solid rgba(124,58,237,0.3)' }}>
                      {word}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Domain Selector */}
            <div className="glass-card p-5">
              <label className="block text-sm font-semibold text-purple-400 mb-2 uppercase tracking-wider">
                🏢 Domain (Optional)
              </label>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full rounded-xl p-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(124,58,237,0.3)' }}
              >
                {DOMAINS.map(d => (
                  <option key={d} value={d} style={{ background: '#1a1a2e' }}>
                    {d || '— Select Domain —'}
                  </option>
                ))}
              </select>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="btn-primary w-full py-4 text-lg font-bold tracking-wide"
              style={{
                background: loading ? 'rgba(124,58,237,0.3)' : 'linear-gradient(135deg, #7c3aed, #2563eb)',
                boxShadow: loading ? 'none' : '0 0 30px rgba(124,58,237,0.4)',
              }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="spinner w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Generating Content...
                </span>
              ) : '⚡ Generate Content'}
            </button>

            {error && (
              <div className="rounded-xl p-4 text-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5' }}>
                ⚠️ {error}
              </div>
            )}
          </div>

          {/* RIGHT PANEL - Output */}
          <div>
            {!content && !loading && (
              <div className="glass-card h-full flex items-center justify-center" style={{ minHeight: '400px' }}>
                <div className="text-center text-gray-500">
                  <div className="text-6xl mb-4">✨</div>
                  <p className="text-lg font-medium">Your content will appear here</p>
                  <p className="text-sm mt-2">Fill in the inputs and click Generate</p>
                </div>
              </div>
            )}

            {loading && (
              <div className="glass-card h-full flex items-center justify-center animate-pulse-glow" style={{ minHeight: '400px' }}>
                <div className="text-center">
                  <div className="text-6xl mb-4">🤖</div>
                  <p className="text-lg font-medium text-purple-400">AI is generating your content...</p>
                  <p className="text-sm text-gray-500 mt-2">This may take a few seconds</p>
                  <div className="flex justify-center gap-2 mt-6">
                    {[0, 1, 2].map(i => (
                      <div key={i} className="w-3 h-3 rounded-full" style={{
                        background: '#7c3aed',
                        animation: `pulse 1.4s ease-in-out ${i * 0.2}s infinite`
                      }} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {content && !loading && (
              <div className="space-y-4">
                {/* Action Buttons */}
                <div className="flex gap-2 flex-wrap">
                  <button onClick={handleRegenerate} className="flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all" style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)', color: 'white' }}>
                    🔄 Regenerate
                  </button>
                  <button onClick={handleCopyAll} className="flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(124,58,237,0.3)', color: '#c4b5fd' }}>
                    📋 Copy All
                  </button>
                  <button onClick={handleDownload} className="flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(124,58,237,0.3)', color: '#c4b5fd' }}>
                    ⬇️ Download
                  </button>
                  <button onClick={handleClear} className="flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5' }}>
                    🗑️ Clear
                  </button>
                </div>

                {/* Content Sections */}
                <div className="space-y-4" style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: '4px' }}>
                  {Object.entries(content).map(([key, items]) => (
                    Array.isArray(items) && items.length > 0 && (
                      <div key={key} className="glass-card p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-bold text-base" style={{ color: '#c4b5fd' }}>
                            {SECTION_LABELS[key] || key}
                          </h3>
                          <button
                            onClick={() => copySection(key, items)}
                            className="text-xs px-3 py-1 rounded-lg transition-all"
                            style={{ background: 'rgba(124,58,237,0.2)', color: '#a78bfa', border: '1px solid rgba(124,58,237,0.3)' }}
                          >
                            Copy
                          </button>
                        </div>
                        <ul className="space-y-2">
                          {items.map((item, index) => (
                            <li key={index} className="flex gap-3 text-sm" style={{ color: '#d1d5db' }}>
                              <span className="font-bold shrink-0" style={{ color: '#7c3aed' }}>{index + 1}.</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
