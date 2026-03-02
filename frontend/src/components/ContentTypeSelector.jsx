// ContentTypeSelector component - implemented inline in App.jsx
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

export default function ContentTypeSelector({ selected, onToggle }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {CONTENT_TYPES.map(({ id, label }) => (
        <label key={id} className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={selected.includes(id)}
            onChange={() => onToggle(id)}
            className="w-4 h-4 rounded accent-purple-500"
          />
          <span className="text-sm" style={{ color: selected.includes(id) ? '#c4b5fd' : '#9ca3af' }}>
            {label}
          </span>
        </label>
      ))}
    </div>
  )
}
