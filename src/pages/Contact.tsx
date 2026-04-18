import './Contact.css';

export function Contact() {
  return (
    <div className="page contact-page">
      <h1>Contact Us</h1>
      <p>Get in touch with us through various channels.</p>
      <div className="contact-methods">
        <div className="contact-card">
          <h3>📧 Email</h3>
          <p>
            <a href="mailto:info@example.com">info@example.com</a>
          </p>
        </div>
        <div className="contact-card">
          <h3>📱 Phone</h3>
          <p>
            <a href="tel:+1234567890">+1 (234) 567-890</a>
          </p>
        </div>
        <div className="contact-card">
          <h3>📍 Address</h3>
          <p>123 Main Street<br />City, State 12345</p>
        </div>
        <div className="contact-card">
          <h3>🕒 Hours</h3>
          <p>Monday - Friday: 9AM - 5PM<br />Saturday - Sunday: Closed</p>
        </div>
      </div>
      <p style={{ marginTop: '2rem', textAlign: 'center', color: '#666' }}>
        Use the Contact form in the Contact page to send us a message.
      </p>
    </div>
  );
}
