import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; 2026 My App. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <span className="separator">|</span>
          <a href="#terms">Terms of Service</a>
          <span className="separator">|</span>
          <a href="#contact">Contact Us</a>
        </div>
      </div>
    </footer>
  );
}
