import { useState } from "react";

const EMPTY = { name: "", email: "", username: "", password: "", confirm: "" };

function validate(step, data) {
  const errors = {};
  if (step === 1) {
    if (!data.name.trim()) errors.name = "Name is required";
    if (!data.email.includes("@")) errors.email = "Enter a valid email";
  }
  if (step === 2) {
    if (data.username.trim().length < 3) errors.username = "At least 3 characters";
    if (data.password.length < 8) errors.password = "At least 8 characters";
    if (data.confirm !== data.password) errors.confirm = "Passwords do not match";
  }
  return errors;
}

function StepOne({ data, errors, onChange }) {
  return (
    <>
      <h3>Personal Info</h3>
      <label>
        Full name
        <input name="name" value={data.name} onChange={onChange} />
      </label>
      {errors.name && <p className="error">{errors.name}</p>}
      <label>
        Email
        <input name="email" type="email" value={data.email} onChange={onChange} />
      </label>
      {errors.email && <p className="error">{errors.email}</p>}
    </>
  );
}

function StepTwo({ data, errors, onChange }) {
  return (
    <>
      <h3>Account Details</h3>
      <label>
        Username
        <input name="username" value={data.username} onChange={onChange} />
      </label>
      {errors.username && <p className="error">{errors.username}</p>}
      <label>
        Password
        <input name="password" type="password" value={data.password} onChange={onChange} />
      </label>
      {errors.password && <p className="error">{errors.password}</p>}
      <label>
        Confirm password
        <input name="confirm" type="password" value={data.confirm} onChange={onChange} />
      </label>
      {errors.confirm && <p className="error">{errors.confirm}</p>}
    </>
  );
}

function StepThree({ data }) {
  return (
    <>
      <h3>Review &amp; Submit</h3>
      <ul className="list">
        <li><span className="grow">Name</span>{data.name}</li>
        <li><span className="grow">Email</span>{data.email}</li>
        <li><span className="grow">Username</span>{data.username}</li>
        <li><span className="grow">Password</span>{"•".repeat(data.password.length)}</li>
      </ul>
    </>
  );
}

function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  }

  function handleNext() {
    const next = validate(step, data);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setStep((s) => s + 1);
  }

  function handleBack() {
    setErrors({});
    setStep((s) => s - 1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submitting", data);
    setSubmitted(true);
  }

  function handleRestart() {
    setData(EMPTY);
    setErrors({});
    setStep(1);
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div>
        <h2>Homework Task 2 — Multi-step Form</h2>
        <p className="success">Registration complete! Welcome, {data.name}.</p>
        <button type="button" onClick={handleRestart}>Start again</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Homework Task 2 — Multi-step Form</h2>
      <p className="muted">Step {step} of 3</p>

      {step === 1 && <StepOne data={data} errors={errors} onChange={handleChange} />}
      {step === 2 && <StepTwo data={data} errors={errors} onChange={handleChange} />}
      {step === 3 && <StepThree data={data} />}

      <div className="row">
        {step > 1 && (
          <button key="back" type="button" onClick={handleBack}>Back</button>
        )}
        {step < 3 && (
          <button key="next" type="button" onClick={handleNext}>Next</button>
        )}
        {step === 3 && (
          <button key="submit" type="submit">Submit</button>
        )}
      </div>
    </form>
  );
}

export default MultiStepForm;