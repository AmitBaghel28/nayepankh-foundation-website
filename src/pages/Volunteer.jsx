import VolunteerForm from '../components/VolunteerForm';
import './Volunteer.css';

const REASONS = [
  {
    title: 'Real, Hands-On Work',
    description: 'No sitting on the sidelines — volunteers are directly involved in distribution drives, outreach, and planning.',
  },
  {
    title: 'Skill Building',
    description: 'Gain experience in coordination, communication, and on-ground problem-solving that classroom learning rarely offers.',
  },
  {
    title: 'A Student-Led Community',
    description: 'Work alongside other students who understand balancing college life with consistent volunteer commitment.',
  },
  {
    title: 'Flexible Involvement',
    description: 'Whether you have a few hours a week or want to take on a bigger role, there is a way to contribute.',
  },
];

function Volunteer() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Get Involved</span>
          <h1>Volunteer With Us</h1>
          <p>
            We're always looking for people who want to give their time, not just their
            money. Here's how you can be part of our work directly.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="why-join-heading">Why Join Us</h2>
          <div className="reasons-grid">
            {REASONS.map((reason) => (
              <div className="reason-card" key={reason.title}>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container volunteer-form-section">
          <div className="volunteer-form-intro">
            <h2>Sign Up to Volunteer</h2>
            <p>
              Fill out the form below and our team will reach out to discuss how you can get
              involved based on your interests and availability.
            </p>
            <p className="form-note">
              Note: this is a frontend project built as part of an internship assignment, so
              this form does not connect to a live backend yet — submitting it will show a
              confirmation message without sending data anywhere.
            </p>
          </div>
          <VolunteerForm />
        </div>
      </section>
    </>
  );
}

export default Volunteer;
