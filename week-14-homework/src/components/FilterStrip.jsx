import Button from "./Button";

export default function FilterStrip({ categories, active, onChange }) {
  return (
    <div className="filter-strip">
      {categories.map((cat) => (
        <Button
          key={cat}
          label={cat}
          size="sm"
          variant={cat === active ? "primary" : "secondary"}
          onClick={() => onChange(cat)}
        />
      ))}
    </div>
  );
}