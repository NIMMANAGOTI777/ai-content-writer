// ToneSelector component - implemented inline in App.jsx
const TONE_OPTIONS = ['Gen Z', 'Premium', 'Elite', 'Serious', 'Hype', 'Tech', 'Startup', 'Innovation', 'Minimal']

export default function ToneSelector({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {TONE_OPTIONS.map(t => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
          style={{
            background: value === t ? 'linear-gradient(135deg, #7c3aed, #2563eb)' : 'rgba(255,255,255,0.05)',
            border: value === t ? '1px solid #7c3aed' : '1px solid rgba(255,255,255,0.1)',
            color: value === t ? 'white' : '#9ca3af',
          }}
        >
          {t}
        </button>
      ))}
    </div>
  )
}
