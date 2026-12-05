export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      className="search"
      placeholder="Search by title, author or tag..."
      aria-label="Search posts"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
