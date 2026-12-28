import { useId, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { submitToFormEndpoint } from '../config/site';

interface EarlyAccessFormProps {
  variant?: 'inline' | 'stacked';
  heading?: string;
  description?: string;
  showUseCase?: boolean;
}

const USE_CASES = ['Daily planning', 'Meeting notes', 'Learning', 'Writing'];

export function EarlyAccessForm({
  variant = 'inline',
  heading = 'Get early access to Sakhi',
  description = 'Leave your email. We will write when there is something real to try.',
  showUseCase = false,
}: EarlyAccessFormProps) {
  const emailId = useId();
  const useCaseId = useId();
  const hpId = useId();

  const [email, setEmail] = useState('');
  const [useCase, setUseCase] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'invalid'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting || honeypot.trim().length > 0) return;

    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('invalid');
      return;
    }

    setSubmitting(true);
    setStatus('idle');

    const result = await submitToFormEndpoint({
      form: 'early-access',
      email: trimmed,
      ...(showUseCase && useCase ? { useCase } : {}),
    });

    setSubmitting(false);

    if (result.ok) {
      setStatus('success');
      setEmail('');
      setUseCase('');
    } else {
      setStatus('error');
    }
  };

  return (
    <div className={variant === 'inline' ? 'inline-access-wrap' : ''}>
      {heading && (
        <h2 className="t-h2" style={{ marginBottom: '14px' }}>
          {heading}
        </h2>
      )}
      {description && <p className="t-lead">{description}</p>}

      <form onSubmit={handleSubmit} noValidate aria-label="Request early access">
        <div className="hp-field" aria-hidden="true">
          <label htmlFor={hpId}>Company website</label>
          <input
            id={hpId}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {variant === 'inline' ? (
          <div className="inline-access-row">
            <label htmlFor={emailId} className="sr-only">
              Email address
            </label>
            <input
              id={emailId}
              type="email"
              required
              autoComplete="email"
              className={`form-input ${status === 'invalid' ? 'has-error' : ''}`}
              placeholder="Email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              aria-invalid={status === 'invalid'}
            />
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary"
            >
              {submitting ? 'Sending...' : 'Request access'}
            </button>
          </div>
        ) : (
          <div className="form-stack" style={{ marginTop: '28px' }}>
            <div className="form-field">
              <label htmlFor={emailId} className="form-label">
                Email
              </label>
              <input
                id={emailId}
                type="email"
                required
                autoComplete="email"
                className={`form-input ${status === 'invalid' ? 'has-error' : ''}`}
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                aria-invalid={status === 'invalid'}
              />
            </div>

            {showUseCase && (
              <div className="form-field">
                <label htmlFor={useCaseId} className="form-label">
                  What would you use it for?
                </label>
                <select
                  id={useCaseId}
                  className="form-select"
                  value={useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                >
                  <option value="">Select an option (optional)</option>
                  {USE_CASES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <button type="submit" disabled={submitting} className="btn btn-primary">
                {submitting ? 'Sending...' : 'Request access'}
              </button>
            </div>
          </div>
        )}

        {status === 'invalid' && (
          <p className="form-error" role="alert">
            Please enter a valid email address.
          </p>
        )}
        {status === 'error' && (
          <p className="form-error" role="alert">
            We couldn&apos;t save your request. Please try again.
          </p>
        )}
        {status === 'success' && (
          <p className="form-success" role="status">
            You&apos;re on the list. We&apos;ll email you when early access opens.
          </p>
        )}

        <p className="form-footnote">
          We use your email only for Sakhi early access updates.{' '}
          <Link to="/legal/privacy">Privacy Policy</Link>
        </p>
      </form>
    </div>
  );
}
