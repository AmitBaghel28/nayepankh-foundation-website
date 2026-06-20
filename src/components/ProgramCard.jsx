import './ProgramCard.css';

function ProgramCard({ icon, title, description, details }) {
  return (
    <div className="program-card">
      <div className="program-icon" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {details && (
        <ul className="program-details">
          {details.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ProgramCard;
