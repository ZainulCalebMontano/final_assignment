import { useForm } from 'react-hook-form';
import './ContactForm.css';

export interface ContactFormData {
  senderName: string;
  message: string;
}

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => void;
}

export function ContactForm({ onSubmit }: ContactFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    defaultValues: {
      senderName: '',
      message: '',
    },
  });

  const onFormSubmit = (data: ContactFormData) => {
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="contact-form">
      <div className="form-group">
        <label htmlFor="senderName">Sender Name *</label>
        <input
          id="senderName"
          type="text"
          placeholder="Enter your full name"
          {...register('senderName', {
            required: 'Name is required',
            minLength: {
              value: 2,
              message: 'Name must be at least 2 characters',
            },
            maxLength: {
              value: 100,
              message: 'Name must not exceed 100 characters',
            },
          })}
          className={errors.senderName ? 'input-error' : ''}
        />
        {errors.senderName && (
          <span className="error-message">{errors.senderName.message}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="message">Message *</label>
        <textarea
          id="message"
          placeholder="Enter your message here..."
          rows={6}
          {...register('message', {
            required: 'Message is required',
            minLength: {
              value: 10,
              message: 'Message must be at least 10 characters',
            },
            maxLength: {
              value: 1000,
              message: 'Message must not exceed 1000 characters',
            },
          })}
          className={errors.message ? 'input-error' : ''}
        />
        {errors.message && (
          <span className="error-message">{errors.message.message}</span>
        )}
      </div>

      <button type="submit" className="submit-btn">
        Send Message
      </button>
    </form>
  );
}
