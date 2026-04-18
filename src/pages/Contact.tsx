import { useState } from 'react';
import type { ContactFormData } from '../components/ContactForm';
import { ContactForm } from '../components/ContactForm';
import { Modal } from '../components/Modal';
import { useTheme } from '../contexts/useTheme';
import './Contact.css';

export function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<ContactFormData | null>(null);
  const { isDark } = useTheme();

  const handleFormSubmit = (data: ContactFormData) => {
    setFormData(data);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div className={`page contact-page ${isDark ? 'dark' : ''}`}>
      <h1>Contact Us</h1>
      <p>Get in touch with us through various channels.</p>
      
      <div className="contact-container">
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

        <div className="form-section">
          <h2>Send us a Message</h2>
          <ContactForm onSubmit={handleFormSubmit} />
        </div>
      </div>

      <Modal isOpen={isModalOpen} title="Message Received!" onClose={handleModalClose}>
        {formData && (
          <div className="form-submission">
            <p>
              <strong>Thank you for reaching out!</strong>
            </p>
            <p>We've received your message and will get back to you shortly.</p>
            <div className="submission-details">
              <h3>Your Message Details:</h3>
              <p>
                <strong>Name:</strong> {formData.senderName}
              </p>
              <p>
                <strong>Message:</strong>
              </p>
              <p className="message-preview">{formData.message}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
