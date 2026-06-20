import { useState } from 'react';
import './Forms.css';

const initialState = { name: '', email: '', subject: '', message: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) {
    errors.email = 'Please enter your email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.message.trim()) errors.message = 'Please enter a message.';
  return errors;
}

function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
    setErrors(validate(values));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setValues(initialState);
      setTouched({});
    }
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <h3>Message sent!</h3>
        <p>Thanks for reaching out — we'll get back to you as soon as possible.</p>
        <button className="btn btn-outline" onClick={() => setSubmitted(false)}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="app-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row form-row-split">
        <div>
          <label htmlFor="c-name">Name *</label>
          <input
            id="c-name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.name && errors.name)}
            aria-describedby={errors.name ? 'c-name-error' : undefined}
          />
          {touched.name && errors.name && (
            <span className="field-error" id="c-name-error">{errors.name}</span>
          )}
        </div>
        <div>
          <label htmlFor="c-email">Email *</label>
          <input
            id="c-email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={errors.email ? 'c-email-error' : undefined}
          />
          {touched.email && errors.email && (
            <span className="field-error" id="c-email-error">{errors.email}</span>
          )}
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="c-subject">Subject (optional)</label>
        <input
          id="c-subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <label htmlFor="c-message">Message *</label>
        <textarea
          id="c-message"
          name="message"
          rows="5"
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(touched.message && errors.message)}
          aria-describedby={errors.message ? 'c-message-error' : undefined}
        />
        {touched.message && errors.message && (
          <span className="field-error" id="c-message-error">{errors.message}</span>
        )}
      </div>

      <button type="submit" className="btn btn-primary">Send Message</button>
    </form>
  );
}

export default ContactForm;
