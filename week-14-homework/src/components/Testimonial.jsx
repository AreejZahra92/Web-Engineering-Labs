export default function Testimonial({ quote, name, role }) {
  return (
    <figure className="testimonial">
      <blockquote>“{quote}”</blockquote>
      <figcaption>
        <strong>{name}</strong> — {role}
      </figcaption>
    </figure>
  );
}