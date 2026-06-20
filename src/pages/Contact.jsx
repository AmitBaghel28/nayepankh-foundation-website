import ContactForm from '../components/ContactForm';
import './Contact.css';

function Contact() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Get in Touch</span>
          <h1>Contact Us</h1>
          <p>Have a question about volunteering, partnerships, or our programs? Reach out.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Contact Information</h2>
            <ul className="contact-info-list">
              <li>
                <strong>Email</strong>
                <span>contact@nayepankh.com</span>
              </li>
              <li>
                <strong>Phone</strong>
                <span>+91 83185 00748</span>
              </li>
              <li>
                <strong>Location</strong>
                <span>Kanpur, Uttar Pradesh, India</span>
              </li>
              <li>
                <strong>Operating Cities</strong>
                <span>Kanpur, Ghaziabad, and other cities</span>
              </li>
            </ul>

            <h3 className="social-heading">Follow Us</h3>
            <ul className="social-list">
              <li><a href="https://www.instagram.com/nayepankhfoundation" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://www.linkedin.com/company/nayepankh" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="https://www.facebook.com/nayepankhfoundation" target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a href="https://www.youtube.com/@nayepankhfoundation" target="_blank" rel="noopener noreferrer">YouTube</a></li>
              <li><a href="https://twitter.com/nayepankh" target="_blank" rel="noopener noreferrer">Twitter</a></li>
            </ul>
          </div>

          <div>
            <h2>Send a Message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
