import { Link } from 'react-router-dom';
import ProgramCard from '../components/ProgramCard';
import './Programs.css';

const PROGRAMS = [
  {
    icon: '📚',
    title: 'Education Support',
    description:
      'We work with underprivileged children who lack access to consistent schooling, basic learning material, or guidance.',
    details: [
      'Distribution of books, stationery, and school supplies',
      'Informal learning sessions led by student volunteers',
      'Support for school enrollment and uniforms',
    ],
  },
  {
    icon: '🍲',
    title: 'Food Distribution',
    description:
      'Regular drives to provide meals and essential groceries to families and individuals who face daily food insecurity.',
    details: [
      'Community meal distribution drives',
      'Ration kits for families in need',
      'Support extended to stray animals during drives',
    ],
  },
  {
    icon: '👕',
    title: 'Clothes Distribution',
    description:
      'Collecting gently-used and new clothing from donors and distributing it to underprivileged families across our cities.',
    details: [
      'Seasonal clothing collection drives',
      'Direct distribution at community centers',
      'Special focus on winter clothing during cold months',
    ],
  },
  {
    icon: '🌸',
    title: 'Women Hygiene Awareness',
    description:
      'Many young women face stigma and lack of access around menstrual hygiene. We work to change both the access and the conversation.',
    details: [
      'Free sanitary napkin distribution',
      'Awareness sessions on menstrual health for women and youth',
      'Breaking stigma through open community dialogue',
    ],
  },
];

function Programs() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Our Work</span>
          <h1>Programs &amp; Initiatives</h1>
          <p>
            Four focus areas, all built around one idea: show up directly where the need is,
            and act on it consistently — not as a one-time gesture.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="programs-list">
            {PROGRAMS.map((program) => (
              <ProgramCard
                key={program.title}
                icon={program.icon}
                title={program.title}
                description={program.description}
                details={program.details}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container how-we-work">
          <h2>How We Choose Where to Work</h2>
          <p>
            Our volunteers identify need directly at the community level — through local
            contacts, school outreach, and on-ground visits in Kanpur, Ghaziabad, and other
            cities — rather than relying only on requests that come to us. This keeps our
            programs grounded in what communities actually need, even when that need doesn't
            fit neatly into a single category.
          </p>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-inner">
          <h2>Want to support one of these programs directly?</h2>
          <p>The most direct way to help is by giving your time as a volunteer.</p>
          <Link to="/volunteer" className="btn btn-primary">Become a Volunteer</Link>
        </div>
      </section>
    </>
  );
}

export default Programs;
