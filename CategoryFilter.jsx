export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="filters" role="group" aria-label="Filter by category">
      {categories.map((name) => (
        <button
          key={name}
          className={name === selected ? "chip active" : "chip"}
          aria-pressed={name === selected}
          onClick={() => onSelect(name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
