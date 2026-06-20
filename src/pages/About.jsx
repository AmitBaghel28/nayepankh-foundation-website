import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import './About.css';

function About() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">About Us</span>
          <h1>Our Story</h1>
          <p>From a small Covid-era relief effort to one of India's largest student-led NGOs.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div>
            <h2>How It Started</h2>
            <p>
              NayePankh Foundation was initiated to bring change and help people during the
              difficult times of the Covid-19 pandemic. What began as a group of students
              organizing relief efforts quickly grew into something larger as the need around
              us became clearer.
            </p>
            <p>
              Later that year, with a revamped vision, the organization took on the name
              NayePankh — meaning "new wings" — reflecting our commitment to uplifting
              underprivileged sections of society and helping them rise toward a better future.
            </p>
            <p>
              Today we are a UP Government registered NGO (80G &amp; 12A), registered under the
              Societies Act, 1860, and recognized as one of the biggest student-led
              organizations in India, with operations across Kanpur, Ghaziabad, and other
              cities.
            </p>
          </div>
          <div className="about-card">
            <h3>At a Glance</h3>
            <ul className="about-facts">
              <li><strong>Founded:</strong> 2021, during the Covid-19 pandemic</li>
              <li><strong>Founder &amp; President:</strong> Prashant Shukla</li>
              <li><strong>Registration:</strong> UP Govt., 80G &amp; 12A, Societies Act 1860</li>
              <li><strong>Cities:</strong> Kanpur, Ghaziabad, and other cities</li>
              <li><strong>People Helped:</strong> 2,00,000+ to date</li>
              <li><strong>Team:</strong> Entirely student-led and student-run</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container mission-vision-grid">
          <div className="mv-card">
            <h3>Our Mission</h3>
            <p>
              To directly support underprivileged communities through education, food,
              clothing, and hygiene initiatives — meeting basic needs first, while working
              toward longer-term dignity and opportunity.
            </p>
          </div>
          <div className="mv-card">
            <h3>Our Vision</h3>
            <p>
              A society where no child is denied an education, no family goes hungry, and no
              woman feels ashamed to talk about her own health — achieved through consistent,
              community-level action, not one-time charity.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Who We Are"
            title="A Student-Led Organization"
            description="What makes NayePankh different is who's behind it."
          />
          <div className="student-led-content">
            <p>
              NayePankh Foundation is run almost entirely by students and young volunteers —
              from fieldwork during distribution drives to outreach and operations. Many of our
              core volunteers and interns are college students who balance their studies with
              regular, hands-on community work.
            </p>
            <p>
              This isn't incidental — it's intentional. We believe young people, given real
              responsibility, can organize meaningful relief efforts without waiting for
              "someday." It also means NayePankh is constantly run by people who are still
              learning, still building processes, and still figuring out the best way to do
              this work — which keeps us close to the ground and open to doing things better.
            </p>
          </div>
        </div>
      </section>

      <section className="section cta-section-light">
        <div className="container cta-inner-light">
          <h2>Want to be part of this story?</h2>
          <Link to="/volunteer" className="btn btn-primary">Join Our Team</Link>
        </div>
      </section>
    </>
  );
}

export default About;
