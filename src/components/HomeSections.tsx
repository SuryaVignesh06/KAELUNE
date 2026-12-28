import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BRAND_PRINCIPLES,
  COMPANY_MILESTONES,
  PRODUCTS,
  TECH_CAPABILITIES,
} from '../data/company';
import { AccordionRow } from './AccordionRow';
import { Button } from './Button';
import { RealLifeIndex } from './RealLifeIndex';
import { Reveal } from './Reveal';

const COLLABORATION_PATHWAYS = [
  {
    index: '01',
    title: 'Research collaborations',
    copy: 'Conversations with researchers and builders exploring human-first AI workflows, verification, and calm interfaces.',
    cta: 'Start a conversation',
    to: '/contact',
  },
  {
    index: '02',
    title: 'Technology partnerships',
    copy: 'Thoughtful integrations and infrastructure partnerships aligned with transparent, privacy-first software.',
    cta: 'Discuss a partnership',
    to: '/contact',
  },
  {
    index: '03',
    title: 'Sakhi early access',
    copy: 'Explore our flagship product in development and get notified when initial testing cohorts open.',
    cta: 'Explore Sakhi',
    to: '/products/sakhi',
  },
];

export function CompanyOverviewSection() {
  return (
    <section
      id="company"
      data-surface="light"
      className="home-section band band-top-rule"
      aria-labelledby="company-overview-title"
    >
      <div className="home-split">
        <Reveal className="home-sticky-rail">
          <p className="chapter">Who we are</p>
          <h2 id="company-overview-title" className="home-section-title">
            Technology should make life simpler<span>.</span>
          </h2>
          <Link to="/about" className="text-link">
            About KAELUNE <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={80}>
          <p className="company-copy">
            KAELUNE is an independent artificial intelligence product company focused on
            building original software that simplifies everyday human experiences.
          </p>
          <p className="company-subcopy">
            We build our own products—starting with Sakhi—rather than operating as a client
            services agency or outsourcing shop. Every system is shaped around clarity,
            restraint, and keeping people in control of the final decision.
          </p>

          <div className="company-pillars">
            <div className="company-pillar">
              <div className="company-pillar-label">Mission</div>
              <p>
                To transform the possibilities of artificial intelligence into practical,
                accessible products that improve how people live, work, and interact with
                technology.
              </p>
            </div>
            <div className="company-pillar">
              <div className="company-pillar-label">Vision</div>
              <p>
                A future where intelligence feels like a natural extension of everyday life,
                helping people achieve more while carrying less complexity.
              </p>
            </div>
          </div>

          <div className="company-milestones" aria-label="Company milestones">
            {COMPANY_MILESTONES.map((item) => (
              <div key={item.phase} className="company-milestone-row">
                <span className="company-milestone-phase">{item.phase}</span>
                <div>
                  <h3 className="company-milestone-title">{item.title}</h3>
                  <p className="company-milestone-detail">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {PRODUCTS.length > 1 && (
            <div className="ecosystem-strip" aria-label="Product ecosystem">
              {PRODUCTS.map((product) => (
                <div key={product.slug} className="ecosystem-item">
                  <div className="company-pillar-label">{product.availability}</div>
                  <h3 className="company-milestone-title">{product.name}</h3>
                  <p className="company-milestone-detail">{product.description}</p>
                  <Link to={product.href} className="text-link" style={{ marginTop: '14px' }}>
                    {product.ctaLabel} <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function EverydayImpactSection() {
  return (
    <section
      id="everyday"
      data-surface="alabaster"
      className="home-section home-stone band band-top-rule"
      aria-labelledby="everyday-title"
    >
      <div className="home-section-head">
        <Reveal>
          <p className="chapter">Built for real life</p>
          <h2 id="everyday-title" className="home-section-title">
            Intelligence that fits<br />into your world<span>.</span>
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="home-section-lead">
            Select a part of the day to see where friction builds up—and how Sakhi is
            designed to step in quietly.
          </p>
        </Reveal>
      </div>

      <Reveal delay={100}>
        <RealLifeIndex />
      </Reveal>
    </section>
  );
}

export function TechnologySection() {
  return (
    <section
      id="technology"
      data-surface="dark"
      className="home-section home-tech band"
      aria-labelledby="technology-title"
    >
      <div className="home-split">
        <Reveal className="home-sticky-rail">
          <p className="chapter">Innovation &amp; technology</p>
          <h2 id="technology-title" className="home-section-title">
            Engineered to finish the task<span>.</span>
          </h2>
          <p className="home-section-lead">
            Six technical foundations behind Sakhi—designed to move from messy language to
            clear, inspectable work you approve.
          </p>
          <Link to="/innovation/technology" className="text-link">
            Explore our technology <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={80} className="hairline-list">
          {TECH_CAPABILITIES.map((cap, index) => (
            <AccordionRow key={cap.title} title={cap.title} defaultOpen={index === 0}>
              <div className="tech-detail-grid">
                <div>
                  <span className="tech-detail-label">What it means</span>
                  <p>{cap.meaning}</p>
                </div>
                <div>
                  <span className="tech-detail-label">Why it matters</span>
                  <p>{cap.matters}</p>
                </div>
                <div>
                  <span className="tech-detail-label">How it contributes</span>
                  <p>{cap.contribution}</p>
                </div>
              </div>
            </AccordionRow>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function PrinciplesSection() {
  const storyRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reached, setReached] = useState<boolean[]>(() =>
    BRAND_PRINCIPLES.map((_, idx) => idx === 0)
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) {
      setProgress(1);
      setActiveIndex(BRAND_PRINCIPLES.length - 1);
      setReached(BRAND_PRINCIPLES.map(() => true));
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const track = storyRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const triggerY = viewportH * 0.68;

      const raw = (triggerY - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);

      let latestActive = 0;
      const nextReached = BRAND_PRINCIPLES.map((_, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return idx === 0;
        const itemRect = el.getBoundingClientRect();
        const nodeY = itemRect.top + 38;
        const isPassed = nodeY <= triggerY || clamped >= 0.99;
        if (isPassed) latestActive = idx;
        return isPassed;
      });

      setActiveIndex(latestActive);
      setReached((prev) =>
        prev.every((val, i) => val === nextReached[i]) ? prev : nextReached
      );
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <section
      id="principles"
      data-surface="light"
      className="home-section home-principles band"
      aria-labelledby="principles-title"
    >
      <div className="home-split">
        <div className="home-sticky-rail">
          <p className="chapter">Our principles</p>
          <h2 id="principles-title" className="home-section-title">
            Built differently.<br />Built with purpose<span>.</span>
          </h2>
          <p className="home-section-lead">
            Four standards that shape every product decision at KAELUNE.
          </p>

          <div className="principle-story-counter" aria-live="polite">
            <span className="principle-counter-current">0{activeIndex + 1}</span>
            <span className="principle-counter-sep">/</span>
            <span>0{BRAND_PRINCIPLES.length}</span>
            <span className="principle-counter-track" aria-hidden="true">
              <i style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
            </span>
          </div>
        </div>

        <div ref={storyRef} className="principle-story">
          <div className="principle-story-rail" aria-hidden="true">
            <i
              className="principle-story-line"
              style={{ transform: `scaleY(${progress})` }}
            />
          </div>

          <div className="principle-story-list">
            {BRAND_PRINCIPLES.map((principle, index) => {
              const isReached = reached[index];
              const isCurrent = index === activeIndex;
              return (
                <article
                  key={principle.title}
                  ref={(el) => {
                    itemRefs.current[index] = el as HTMLDivElement | null;
                  }}
                  className={`principle-story-item ${isReached ? 'is-reached' : ''} ${
                    isCurrent ? 'is-current' : ''
                  }`}
                >
                  <span className="principle-story-node" aria-hidden="true" />
                  <span className="principle-index">0{index + 1}</span>
                  <h3 className="principle-heading">{principle.title}</h3>
                  <p className="principle-copy">{principle.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CollaborationSection() {
  return (
    <section
      id="collaboration"
      data-surface="dark"
      className="home-section band"
      aria-labelledby="collaboration-title"
    >
      <div className="home-section-head">
        <Reveal>
          <p className="chapter">Work with us</p>
          <h2 id="collaboration-title" className="home-section-title">
            The future is built together<span>.</span>
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <Button to="/contact" variant="primary" withArrow>
            Connect with us
          </Button>
        </Reveal>
      </div>

      <Reveal delay={100} className="collab-grid">
        {COLLABORATION_PATHWAYS.map((pathway) => (
          <div key={pathway.title} className="collab-cell">
            <div>
              <span className="collab-index">{pathway.index}</span>
              <h3 className="collab-title">{pathway.title}</h3>
              <p className="collab-copy">{pathway.copy}</p>
            </div>
            <Link to={pathway.to} className="text-link" style={{ width: 'fit-content' }}>
              {pathway.cta} <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
