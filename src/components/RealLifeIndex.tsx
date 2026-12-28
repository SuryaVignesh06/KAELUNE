import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { REAL_LIFE_CATEGORIES } from '../data/company';

export function RealLifeIndex() {
  const [activeId, setActiveId] = useState(REAL_LIFE_CATEGORIES[0].id);
  const active = REAL_LIFE_CATEGORIES.find((d) => d.id === activeId) ?? REAL_LIFE_CATEGORIES[0];

  return (
    <div className="real-life-grid">
      <div className="index-list" role="tablist" aria-label="Everyday categories">
        {REAL_LIFE_CATEGORIES.map((category) => {
          const isActive = category.id === active.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(category.id)}
              onMouseEnter={() => setActiveId(category.id)}
              className={`index-row-btn ${isActive ? 'is-active' : ''}`}
            >
              <span className="index-row-title">{category.title}</span>
              <ArrowRight
                size={18}
                strokeWidth={1.5}
                style={{
                  color: isActive ? 'var(--ink-primary)' : 'var(--ink-tertiary)',
                  transform: isActive ? 'translateX(4px)' : 'none',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1), color 180ms ease',
                }}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <div key={active.id} className="index-detail-panel" role="tabpanel">
        <div className="index-triad-row">
          <span className="t-mono-index" style={{ paddingTop: '4px' }}>Problem</span>
          <p className="t-body">{active.problem}</p>
        </div>

        <div className="index-triad-row">
          <span className="t-mono-index" style={{ paddingTop: '4px', color: 'var(--signal-ion)' }}>
            How Sakhi helps
          </span>
          <p className="t-body t-primary">{active.solution}</p>
        </div>

        <div className="index-triad-row">
          <span className="t-mono-index" style={{ paddingTop: '4px' }}>Result</span>
          <p className="t-body">{active.benefit}</p>
        </div>
      </div>
    </div>
  );
}
