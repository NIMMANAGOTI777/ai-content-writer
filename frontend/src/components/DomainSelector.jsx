// DomainSelector component - implemented inline in App.jsx
const DOMAINS = [
  '', 'Health', 'Education', 'Agriculture', 'Automation',
  'Sports', 'Sustainability', 'Transport', 'Safety',
  'Tourism', 'AI', 'Robotics', 'Hardware'
]

export default function DomainSelector({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl p-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(124,58,237,0.3)' }}
    >
      {DOMAINS.map(d => (
        <option key={d} value={d} style={{ background: '#1a1a2e' }}>
          {d || '— Select Domain —'}
        </option>
      ))}
    </select>
  )
}
