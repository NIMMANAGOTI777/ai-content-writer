// TopicInput component - implemented inline in App.jsx
export default function TopicInput({ value, onChange }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="e.g., Hackathon Registration Open, Prize Pool ₹1L, Builders Only..."
      rows={3}
      className="w-full rounded-xl p-3 text-white text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(124,58,237,0.3)' }}
    />
  )
}
