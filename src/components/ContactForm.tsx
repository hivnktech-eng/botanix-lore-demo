import { useState } from 'react';

const ContactForm = () => {
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Message sent successfully! We will get back to you shortly.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="section-container contact-section bg-sand">
      <div className="contact-grid">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Have questions about your routine, pre-orders, or ingredients? Our botanical experts are here to help.</p>
          <p className="mt-2"><strong>Email:</strong> botanixlore@gmail.com</p>
          <p><strong>Phone:</strong> +91 98123 XXXXX</p>
        </div>
        <div className="contact-form-container">
          {status && <div className="form-success-alert">{status}</div>}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group row">
              <input type="text" placeholder="First Name" required />
              <input type="text" placeholder="Last Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Email Address" required />
            </div>
            <div className="form-group">
              <select defaultValue="general">
                <option value="general">General Inquiry</option>
                <option value="preorder">Pre-Order Question</option>
                <option value="feedback">Product Feedback</option>
              </select>
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows={4} required></textarea>
            </div>
            <button type="submit" className="btn btn-primary full-width">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
