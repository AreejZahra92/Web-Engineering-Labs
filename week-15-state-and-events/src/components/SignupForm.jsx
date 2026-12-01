import { useState } from "react";

function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  // One handleChange for all three inputs
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.includes("@")) next.email = "Enter a valid email";
    if (form.password.length < 8) next.password = "At least 8 characters";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setMessage("");
      return;
    }
    console.log("Submitting", form);
    setMessage(`Signed up successfully as ${form.name}!`);
    setForm({ name: "", email: "", password: "" });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Activity B — Signup Form</h2>

      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} />
      </label>
      {errors.name && <p className="error">{errors.name}</p>}

      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} />
      </label>
      {errors.email && <p className="error">{errors.email}</p>}

      <label>
        Password
        <input name="password" type="password" value={form.password} onChange={handleChange} />
      </label>
      {errors.password && <p className="error">{errors.password}</p>}

      <div className="row">
        <button type="submit">Sign up</button>
      </div>
      {message && <p className="success">{message}</p>}
    </form>
  );
}

export default SignupForm;