export default function SearchBar({ value, onChange, placeholder = 'Szukaj miasta…' }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label="Szukaj miasta"
      style={{ width: '100%' }}
    />
  )
}
