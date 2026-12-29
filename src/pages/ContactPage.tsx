import { HeroGrid } from '../components/HeroGrid';
import { useId, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../components/Section';
import { SITE_CONFIG, submitToFormEndpoint } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ContactPage() {
  useDocumentMeta(
    'Contact — KAELUNE',
    'Get in touch with KAELUNE for partnerships, press, or general questions.'
  );

  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const hpId = useId();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting || honeypot.trim().length > 0) return;

    const next: typeof errors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (message.trim().length < 5) next.message = 'Please write a short message.';

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    setStatus('idle');

    const result = await submitToFormEndpoint({
      form: 'contact',
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });

    setSubmitting(false);

    if (result.ok) {
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } else {
      setStatus('error');
    }
  };

  return (
    <>
      <Section surface="dark" padding="none" className="hero-band">
        <HeroGrid offset={51} />
        <div className="hero-content">
          <h1 className="t-h1-page">Talk to us</h1>
          <p className="t-lead hero-sub">
            For questions about Sakhi Beta or FinIntel, start with our{' '}
            <Link to="/support" style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              help page
            </Link>.
          </p>
        </div>
      </Section>

      <Section surface="light" padding="default">
        {!SITE_CONFIG.formEndpoint ? (
          <p className="t-lead">
            Tell us what would make your everyday work calmer or ask to be notified about the Sakhi desktop release or FinIntel launch.
            {SITE_CONFIG.contactEmail && <a className="text-link" href={`mailto:${SITE_CONFIG.contactEmail}`}> Email {SITE_CONFIG.contactEmail}</a>}
          </p>
        ) : (
        <form onSubmit={handleSubmit} className="form-stack" noValidate>
          <div className="hp-field" aria-hidden="true">
            <label htmlFor={hpId}>Website</label>
            <input
              id={hpId}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor={nameId} className="form-label">Name</label>
            <input
              id={nameId}
              type="text"
              autoComplete="name"
              className={`form-input ${errors.name ? 'has-error' : ''}`}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <span className="form-error" style={{ marginTop: 0 }} role="alert">{errors.name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor={emailId} className="form-label">Email</label>
            <input
              id={emailId}
              type="email"
              autoComplete="email"
              className={`form-input ${errors.email ? 'has-error' : ''}`}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <span className="form-error" style={{ marginTop: 0 }} role="alert">{errors.email}</span>}
          </div>

          <div className="form-field">
            <label htmlFor={messageId} className="form-label">Message</label>
            <textarea
              id={messageId}
              className={`form-textarea ${errors.message ? 'has-error' : ''}`}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && <span className="form-error" style={{ marginTop: 0 }} role="alert">{errors.message}</span>}
          </div>

          <div>
            <button type="submit" disabled={submitting} className="btn btn-primary">
              {submitting ? 'Sending...' : 'Send message'}
            </button>
          </div>

          {status === 'success' && (
            <p className="form-success" role="status">
              Thanks, we&apos;ve received your message.
            </p>
          )}
          {status === 'error' && (
            <p className="form-error" role="alert">
              Your message didn&apos;t send. Please try again
              {SITE_CONFIG.contactEmail ? `, or email ${SITE_CONFIG.contactEmail}` : ''}.
            </p>
          )}
        </form>
        )}
      </Section>
    </>
  );
}
