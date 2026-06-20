import { useState } from 'react';
import './Forms.css';

const INTEREST_AREAS = [
  'Education Support',
  'Food Distribution',
  'Clothes Distribution',
  'Hygiene Awareness',
  'Event & Social Media Support',
];

const initialState = {
  name: '',
  email: '',
  phone: '',
  city: '',
  interest: '',
  availability: '',
  message: '',
};

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (!/^[0-9]{10}$/.test(values.phone.replace(/\s|-/g, ''))) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  if (!values.city.trim()) {
    errors.city = 'Please enter your city.';
  }

  if (!values.interest) {
    errors.interest = 'Please select an area of interest.';
  }

  return errors;
}

function VolunteerForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(values));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setTouched({
      name: true,
      email: true,
      phone: true,
      city: true,
      interest: true,
    });

    if (Object.keys(validationErrors).length === 0) {
      // No backend in this build - this is a static frontend project.
      // In a real deployment this would POST to an API or form service.
      setSubmitted(true);
      setValues(initialState);
      setTouched({});
    }
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <h3>Thank you for signing up!</h3>
        <p>
          We've noted your interest in volunteering with NayePankh Foundation. Our team will
          reach out to you at the contact details you provided.
        </p>
        <button className="btn btn-outline" onClick={() => setSubmitted(false)}>
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <form className="app-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="name">Full Name *</label>
        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(touched.name && errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {touched.name && errors.name && (
          <span className="field-error" id="name-error">{errors.name}</span>
        )}
      </div>

      <div className="form-row form-row-split">
        <div>
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {touched.email && errors.email && (
            <span className="field-error" id="email-error">{errors.email}</span>
          )}
        </div>

        <div>
          <label htmlFor="phone">Phone Number *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.phone && errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            placeholder="10-digit mobile number"
          />
          {touched.phone && errors.phone && (
            <span className="field-error" id="phone-error">{errors.phone}</span>
          )}
        </div>
      </div>

      <div className="form-row form-row-split">
        <div>
          <label htmlFor="city">City *</label>
          <input
            id="city"
            name="city"
            type="text"
            value={values.city}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.city && errors.city)}
            aria-describedby={errors.city ? 'city-error' : undefined}
          />
          {touched.city && errors.city && (
            <span className="field-error" id="city-error">{errors.city}</span>
          )}
        </div>

        <div>
          <label htmlFor="interest">Area of Interest *</label>
          <select
            id="interest"
            name="interest"
            value={values.interest}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.interest && errors.interest)}
            aria-describedby={errors.interest ? 'interest-error' : undefined}
          >
            <option value="">Select an option</option>
            {INTEREST_AREAS.map((area) => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>
          {touched.interest && errors.interest && (
            <span className="field-error" id="interest-error">{errors.interest}</span>
          )}
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="availability">Availability (optional)</label>
        <input
          id="availability"
          name="availability"
          type="text"
          value={values.availability}
          onChange={handleChange}
          placeholder="e.g. Weekends, 2-3 hours a week"
        />
      </div>

      <div className="form-row">
        <label htmlFor="message">Why do you want to volunteer? (optional)</label>
        <textarea
          id="message"
          name="message"
          rows="4"
          value={values.message}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn btn-primary">Submit Volunteer Form</button>
    </form>
  );
}

export default VolunteerForm;
