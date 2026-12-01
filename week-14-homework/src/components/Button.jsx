export default function Button({
  label,
  variant = "primary",
  size = "md",
  disabled = false,
  icon,
  ...rest
}) {
  return (
    <button
      type="button"
      className={`btn btn--${variant} btn--${size}`}
      disabled={disabled}
      {...rest}
    >
      {icon && <span className="btn__icon">{icon}</span>}
      {label}
    </button>
  );
}