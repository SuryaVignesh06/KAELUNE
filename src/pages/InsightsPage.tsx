import { HeroGrid } from '../components/HeroGrid';
import { Link } from 'react-router-dom';
import { Section } from '../components/Section';
import { INSIGHT_ARTICLES, getReadTime } from '../data/insights';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function InsightsPage() {
  useDocumentMeta(
    'Insights — KAELUNE',
    'Notes on calmer software, task completion, and honest AI design from KAELUNE.'
  );

  return (
    <>
      <Section surface="dark" padding="none" className="hero-band">
        <HeroGrid offset={68} />
        <div className="hero-content">
          <h1 className="t-h1-page">Insights from KAELUNE.</h1>
          <p className="t-lead hero-sub">
            Notes on building AI tools for everyday work, from first drafts to final decisions.
          </p>
        </div>
      </Section>

      <Section surface="alabaster" padding="default">
        <div className="simple-row-list">
          {INSIGHT_ARTICLES.map((article) => (
            <Link key={article.slug} to={`/insights/${article.slug}`} className="insight-row">
              <div style={{ maxWidth: '680px' }}>
                <h2 className="t-h3" style={{ fontSize: '26px' }}>{article.title}</h2>
                <p className="t-body" style={{ marginTop: '10px' }}>{article.thesis}</p>
              </div>
              <div className="t-mono-meta" style={{ whiteSpace: 'nowrap' }}>
                {article.publishDate ? `${article.publishDate} · ` : ''}
                {getReadTime(article)}
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
