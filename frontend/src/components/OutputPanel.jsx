// OutputPanel component - implemented inline in App.jsx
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

export default function OutputPanel({ content, loading, onCopySection }) {
  if (loading) return null
  if (!content) return null

  return (
    <div className="space-y-4">
      {Object.entries(content).map(([key, items]) => (
        Array.isArray(items) && items.length > 0 && (
          <div key={key} className="glass-card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-base" style={{ color: '#c4b5fd' }}>
                {SECTION_LABELS[key] || key}
              </h3>
              <button
                onClick={() => onCopySection(key, items)}
                className="text-xs px-3 py-1 rounded-lg"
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
  )
}
