import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-col">
          <div className="footer-logo">
            <span className="logo-mark">NP</span>
            <span>NayePankh Foundation</span>
          </div>
          <p>
            A UP Government registered NGO (80G &amp; 12A), student-led, working to give
            "naye pankh" — new wings — to underprivileged communities across Kanpur,
            Ghaziabad and beyond.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/programs">Our Programs</Link></li>
            <li><Link to="/volunteer">Volunteer With Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li>contact@nayepankh.com</li>
            <li>+91 83185 00748</li>
            <li>Kanpur, Uttar Pradesh, India</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Follow Us</h4>
          <ul className="footer-social">
            <li><a href="https://www.instagram.com/nayepankhfoundation" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="https://www.linkedin.com/company/nayepankh" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://www.facebook.com/nayepankhfoundation" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a href="https://www.youtube.com/@nayepankhfoundation" target="_blank" rel="noopener noreferrer">YouTube</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {year} NayePankh Foundation. Registered under the Societies Act, 1860.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
