// TrendToggle component - implemented inline in App.jsx
export default function TrendToggle({ value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="relative w-14 h-7 rounded-full transition-all duration-300"
      style={{
        background: value ? 'linear-gradient(135deg, #7c3aed, #2563eb)' : 'rgba(255,255,255,0.1)',
        boxShadow: value ? '0 0 15px rgba(124,58,237,0.5)' : 'none',
      }}
    >
      <span
        className="absolute top-0.5 w-6 h-6 bg-white rounded-full transition-all duration-300"
        style={{ left: value ? '30px' : '2px' }}
      />
    </button>
  )
}
