import { Section } from '../components/Section';
import { SITE_CONFIG } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  useDocumentMeta(
    mode === 'privacy' ? 'Privacy Policy — KAELUNE' : 'Terms of Service — KAELUNE',
    mode === 'privacy'
      ? 'How KAELUNE handles form submissions and personal information.'
      : 'Terms governing use of the KAELUNE website and Sakhi previews.'
  );

  const {
    effectiveDate,
    legalName,
    registeredAddress,
    contactEmail,
    formProvider,
    dataRetention,
    governingLaw,
  } = SITE_CONFIG;

  const hasWhoWeAre = Boolean(legalName || registeredAddress || contactEmail);

  return (
    <>
      <Section surface="light" padding="manifesto">
        <div className="container-narrow" style={{ paddingTop: '56px' }}>
          <h1 className="t-h1-page">
            {mode === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
          </h1>
          {effectiveDate && (
            <p className="t-body" style={{ marginTop: '20px' }}>
              Effective {effectiveDate}.
            </p>
          )}
        </div>
      </Section>

      <Section surface="alabaster" padding="compact" topRule>
        {mode === 'privacy' ? (
          <div className="article-prose">
            {hasWhoWeAre && (
              <>
                <h2>Who we are.</h2>
                <p>
                  {[legalName, registeredAddress].filter(Boolean).join(', ')}
                  {legalName || registeredAddress ? '. ' : ''}
                  {contactEmail ? `Contact: ${contactEmail}.` : ''}
                </p>
              </>
            )}

            <h2>What we collect.</h2>
            <p>
              What you type into our forms: your email, and where you provide them, your name,
              message and intended use. For career enquiries, we receive the skills and résumé you choose to send. Our hosting and form providers may also process technical
              data such as IP address.
            </p>

            <h2>Why.</h2>
            <p>We use these details to answer questions, review career enquiries and send the Sakhi updates you request.</p>

            {import.meta.env.VITE_CAREERS_ENDPOINT && <p>Career submissions pass through Cloudflare Workers and Resend for email delivery to our team.</p>}
            {formProvider && (
              <>
                <h2>Who handles it.</h2>
                <p>{formProvider} stores form submissions for us.</p>
              </>
            )}

            {dataRetention && (
              <>
                <h2>How long.</h2>
                <p>{dataRetention}, or until you ask us to delete it.</p>
              </>
            )}

            <h2>Your choices.</h2>
            <p>
              {contactEmail ? (
                <>
                  Email{' '}
                  <a
                    href={`mailto:${contactEmail}`}
                    style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}
                  >
                    {contactEmail}
                  </a>{' '}
                  to see, correct or delete your data, or to stop updates.
                </>
              ) : (
                'Contact us to see, correct or delete your data, or to stop updates.'
              )}
            </p>
          </div>
        ) : (
          <div className="article-prose">
            <p>
              This site describes a product in development. Demos are examples, not an offer of
              service.
            </p>
            <p>Requesting early access does not guarantee it.</p>
            {legalName && <p>Site content and brand elements belong to {legalName}.</p>}
            {governingLaw && <p>These terms are governed by the laws of {governingLaw}.</p>}
            {contactEmail && (
              <p>
                Contact:{' '}
                <a
                  href={`mailto:${contactEmail}`}
                  style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  {contactEmail}
                </a>
                .
              </p>
            )}
          </div>
        )}
      </Section>
    </>
  );
}
