import { Link } from 'react-router-dom';
import './NotFound.css';

export function NotFound() {
  return (
    <div className="page not-found-page">
      <div className="not-found-content">
        <h1 className="error-code">404</h1>
        <h2>Page Not Found</h2>
        <p>
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="home-button">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
