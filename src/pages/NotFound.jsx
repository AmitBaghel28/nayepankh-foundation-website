import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center' }}>
      <div className="container">
        <h1>404</h1>
        <p style={{ marginBottom: '1.6rem' }}>The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </section>
  );
}

export default NotFound;
