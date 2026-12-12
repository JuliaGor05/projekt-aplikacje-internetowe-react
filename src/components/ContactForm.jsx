import { useState } from 'react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (name.trim().length < 2) {
      newErrors.name = 'Imię/Nick musi mieć co najmniej 2 znaki.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      newErrors.email = 'Wprowadź poprawny adres e-mail.';
    }
    if (message.trim().length < 10) {
      newErrors.message = 'Wiadomość musi zawierać co najmniej 10 znaków.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setStatus({
        type: 'success',
        text: 'Dziękuję! Twoja wiadomość została pomyślnie wysłana.'
      });
      setName('');
      setEmail('');
      setMessage('');
    } else {
      setStatus({
        type: 'error',
        text: 'Uzupełnij poprawnie wszystkie pola formularza.'
      });
    }
  };

  return (
    <section id="contact" className="contact-section container">
      <h2 className="section-title">Napisz do Mnie</h2>
      <p className="section-subtitle">
        Masz podobny gust do gier, chcesz o coś zapytać albo zagrać razem w LoLa? Wyślij mi wiadomość!
      </p>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="userName">Twoje Imię lub Nick:</label>
          <input
            type="text"
            id="userName"
            placeholder="np. Asia / Gamer99"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="userEmail">Twój Adres E-mail:</label>
          <input
            type="email"
            id="userEmail"
            placeholder="np. ja@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="userMessage">Wiadomość:</label>
          <textarea
            id="userMessage"
            rows="4"
            placeholder="Napisz coś od siebie..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
          {errors.message && <span className="error-msg">{errors.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary">
          Wyślij wiadomość
        </button>

        {status.text && (
          <div className={`form-status ${status.type}`}>{status.text}</div>
        )}
      </form>
    </section>
  );
}