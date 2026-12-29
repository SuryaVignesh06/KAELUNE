import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { SITE_CONFIG } from '../config/site';
import { EarlyAccessForm } from '../components/EarlyAccessForm';
import { Section } from '../components/Section';
import { INSIGHT_ARTICLES, getReadTime } from '../data/insights';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ArticleDetailPage() {
  const { slug } = useParams();
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);
  const related = INSIGHT_ARTICLES.filter((a) => a.slug !== slug).slice(0, 2);

  useDocumentMeta(
    article ? `${article.title} — KAELUNE` : 'Article not found — KAELUNE',
    article?.thesis ?? 'Read ideas, progress and perspectives from KAELUNE.'
  );

  if (!article) {
    return (
      <Section surface="dark" padding="none" className="hero-band">
        <div className="hero-content">
          <h1 className="t-h1-page">This page doesn&apos;t exist</h1>
          <div className="hero-cta-row">
            <Button to="/insights" variant="primary">
              Back to Insights
            </Button>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <>
      <Section surface="light" padding="manifesto">
        <div className="container-narrow" style={{ paddingTop: '56px' }}>
          <Link to="/insights" className="text-link" style={{ marginBottom: '32px' }}>
            All Insights
          </Link>
          <p className="t-mono-index" style={{ marginBottom: '16px' }}>{article.category}</p>
          <h1 className="t-h1-page" style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)' }}>
            {article.title}
          </h1>
          <p className="t-lead" style={{ marginTop: '20px' }}>{article.thesis}</p>
          <div className="t-mono-meta" style={{ marginTop: '24px', paddingTop: '18px', borderTop: '1px solid var(--border-subtle)' }}>
            {article.author}
            {article.publishDate ? ` · ${article.publishDate}` : ''}
            {` · ${getReadTime(article)}`}
          </div>
        </div>
      </Section>

      <Section surface="alabaster" padding="compact" topRule>
        <div className="article-prose">
          {article.body.map((block, idx) => {
            if (block.type === 'h2') return <h2 key={idx}>{block.text}</h2>;
            if (block.type === 'blockquote') return <blockquote key={idx}>{block.text}</blockquote>;
            if (block.type === 'ul' && block.items) {
              return (
                <ul key={idx}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return <p key={idx}>{block.text}</p>;
          })}
        </div>

        {related.length > 0 && (
          <div style={{ marginTop: '72px', paddingTop: '48px', borderTop: '1px solid var(--border-subtle)' }}>
            <h2 className="t-h3" style={{ marginBottom: '24px' }}>Related insights</h2>
            <div className="simple-row-list">
              {related.map((item) => (
                <Link key={item.slug} to={`/insights/${item.slug}`} className="insight-row">
                  <div>
                    <div className="t-mono-index" style={{ marginBottom: '6px' }}>{item.category}</div>
                    <div className="t-h3" style={{ fontSize: '21px' }}>{item.title}</div>
                  </div>
                  <span className="t-mono-meta" style={{ whiteSpace: 'nowrap' }}>{getReadTime(item)}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Section>

      {SITE_CONFIG.formEndpoint && <Section surface="dark" padding="default">
        <EarlyAccessForm variant="inline" />
      </Section>}
    </>
  );
}
