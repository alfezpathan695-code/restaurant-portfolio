import { useState } from 'react';
import Reveal from './Reveal.jsx';

const staticPreview = import.meta.env.VITE_STATIC_PREVIEW === 'true';

function useSubmission(endpoint) {
  const [status, setStatus] = useState({ loading: false, message: '', error: false });

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if ('guests' in values) values.guests = Number(values.guests);
    setStatus({ loading: true, message: '', error: false });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to submit. Please try again.');
      form.reset();
      setStatus({ loading: false, message: result.message, error: false });
    } catch (error) {
      setStatus({ loading: false, message: error.message === 'Failed to fetch' ? 'Cannot connect to the server. Please try again.' : error.message, error: true });
    }
  }
  return { submit, status };
}

function Status({ status }) {
  return status.message && <p className={`form-status ${status.error ? 'error' : 'success'}`} role={status.error ? 'alert' : 'status'}>{status.message}</p>;
}

function today() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function Reservation() {
  const { submit, status } = useSubmission('/api/reservations');
  return (
    <section className="section reservation" id="reservation">
      <Reveal className="reservation-copy" direction="left"><p className="eyebrow">YOUR TABLE AWAITS</p><h2>Good food.<br /><em>Better company.</em></h2><p>{staticPreview ? 'Make room for a memorable evening. Please call us to enquire about a table.' : "Make room for a memorable evening. Send us a reservation request and we'll get in touch to confirm your table."}</p><div className="hours"><span>DINNER HOURS</span><strong>Every day · 5:00 PM – 11:00 PM</strong></div></Reveal>
      <Reveal as="form" className="form-panel" direction="right" onSubmit={submit}>
        <p className="eyebrow">COME DINE WITH US</p><h3>Request a table</h3>
        {staticPreview && <p className="static-notice" role="status">Online reservations are unavailable on this preview. Please call <a href="tel:+7878351281">+7878351281</a>.</p>}
        <fieldset disabled={staticPreview}>
        <div className="form-grid">
          <label>Full name<input name="name" maxLength="100" autoComplete="name" placeholder="Your name" required /></label>
          <label>Email address<input name="email" type="email" maxLength="254" autoComplete="email" placeholder="you@example.com" required /></label>
          <label>Phone number<input name="phone" type="tel" maxLength="30" minLength="7" autoComplete="tel" placeholder="+91 98765 43210" required /></label>
          <label>Guests<input name="guests" type="number" min="1" max="20" defaultValue="2" required /></label>
          <label>Date<input name="date" type="date" min={today()} required /></label>
          <label>Time<input name="time" type="time" required /></label>
        </div>
        <button className="button button-primary form-button" disabled={status.loading}>{status.loading ? 'Sending...' : 'Request reservation'} <span>↗</span></button>
        </fieldset>
        <Status status={status} />
      </Reveal>
    </section>
  );
}

export function Contact() {
  const { submit, status } = useSubmission('/api/messages');
  return (
    <section className="section contact-section" id="contact">
      <Reveal className="contact-copy" direction="left"><p className="eyebrow">WE'D LOVE TO HEAR FROM YOU</p><h2>Come on <em>over.</em></h2><p>Have a question or a special occasion in mind? Drop us a note.</p>
        <div className="contact-detail"><span>FIND US</span><p>123 Borkhera, Foodie kota City</p></div>
        <div className="contact-detail"><span>GET IN TOUCH</span><p><a href="tel:+7878351281">+7878351281</a><br /><a href="mailto:alfezpathan695@gmail.com">alfezpathan695@gmail.com</a></p></div>
      </Reveal>
      <Reveal as="form" className="contact-form" direction="right" onSubmit={submit}>
        {staticPreview && <p className="static-notice" role="status">The contact form is unavailable on this preview. Please use the phone number or email shown here.</p>}
        <fieldset disabled={staticPreview}>
        <div className="form-grid"><label>Full name<input name="name" maxLength="100" autoComplete="name" placeholder="Your name" required /></label><label>Email address<input name="email" type="email" maxLength="254" autoComplete="email" placeholder="you@example.com" required /></label></div>
        <label>Your message<textarea name="message" rows="5" maxLength="2000" placeholder="Tell us what's on your mind..." required /></label>
        <button className="button button-primary" disabled={status.loading}>{status.loading ? 'Sending...' : 'Send message'} <span>↗</span></button>
        </fieldset>
        <Status status={status} />
      </Reveal>
    </section>
  );
}
