import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import ProgramCard from '../components/ProgramCard';
import './Home.css';

const PROGRAM_PREVIEWS = [
  {
    icon: '📚',
    title: 'Education Support',
    description: 'Helping underprivileged children access basic education, books, and learning support.',
  },
  {
    icon: '🍲',
    title: 'Food Distribution',
    description: 'Regular food distribution drives for families and individuals facing hunger.',
  },
  {
    icon: '👕',
    title: 'Clothes Distribution',
    description: 'Collecting and distributing clothes to underprivileged families across our cities.',
  },
  {
    icon: '🌸',
    title: 'Hygiene Awareness',
    description: 'Sanitary napkin distribution and menstrual hygiene awareness campaigns for women.',
  },
];

const STATS = [
  { value: '2,00,000+', label: 'People Helped' },
  { value: '2021', label: 'Founded During Covid' },
  { value: 'Kanpur, Ghaziabad +', label: 'Cities of Operation' },
  { value: '100% Student-Led', label: 'Our Team' },
];

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="eyebrow">UP Govt. Registered &middot; 80G &amp; 12A NGO</span>
            <h1>Giving New Wings to Underprivileged Communities</h1>
            <p>
              NayePankh Foundation is a student-led NGO working across Kanpur, Ghaziabad and
              other cities to uplift underprivileged communities through education, food,
              clothing, and hygiene awareness initiatives.
            </p>
            <div className="hero-actions">
              <Link to="/volunteer" className="btn btn-primary">Become a Volunteer</Link>
              <Link to="/programs" className="btn btn-outline">See Our Programs</Link>
            </div>
          </div>
          <div className="hero-stats" aria-label="Our impact in numbers">
            {STATS.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Key Initiatives"
            description="Four focus areas where we work directly with communities to create real, lasting change."
          />
          <div className="program-grid">
            {PROGRAM_PREVIEWS.map((p) => (
              <ProgramCard key={p.title} icon={p.icon} title={p.title} description={p.description} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/programs" className="btn btn-outline">View All Programs</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt mission-section">
        <div className="container mission-inner">
          <div>
            <span className="eyebrow">Our Mission</span>
            <h2>Service to mankind is service to god.</h2>
            <p>
              Founded in 2021 during the difficult days of the Covid-19 pandemic, NayePankh
              Foundation began as a small student effort to help people get through tough
              times. The name "NayePankh" means giving new wings — our commitment to uplifting
              the underprivileged sections of society for a better future.
            </p>
            <p>
              Today, we are one of the largest student-led NGOs in India, but our approach
              hasn't changed: show up directly in communities, listen to what's needed, and
              act on it — whether that's a meal, a school uniform, or a conversation about
              menstrual hygiene that's long overdue.
            </p>
            <Link to="/about" className="btn btn-primary">Read Our Story</Link>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-inner">
          <h2>Ready to be part of the change?</h2>
          <p>
            Whether you have a few hours a week or a specific skill to offer, there's a place
            for you at NayePankh Foundation.
          </p>
          <Link to="/volunteer" className="btn btn-primary">Join as a Volunteer</Link>
        </div>
      </section>
    </>
  );
}

export default Home;
