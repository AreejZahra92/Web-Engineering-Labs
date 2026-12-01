import Testimonial from "./Testimonial";

export default function TestimonialList({ items }) {
  return (
    <div className="testimonial-grid">
      {items.map((t) => (
        <Testimonial key={t.id} quote={t.quote} name={t.name} role={t.role} />
      ))}
    </div>
  );
}