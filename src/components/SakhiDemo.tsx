import { Check, Copy } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { SAKHI_SCENARIOS, SAKHI_STEPS, type ExecutionStageId } from '../data/sakhi';
import { StatusBadge } from './StatusBadge';

export function SakhiDemo() {
  const [params] = useSearchParams();
  const chosen = Math.max(0, SAKHI_SCENARIOS.findIndex(s => s.id === params.get('example')));
  const [scenarioIdx, setScenarioIdx] = useState(chosen);
  const [stepIdx, setStepIdx] = useState(0);
  const [approvedIds, setApprovedIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const scenarioRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const scenario = SAKHI_SCENARIOS[scenarioIdx];
  const step = SAKHI_STEPS[stepIdx];
  const isApproved = approvedIds.includes(scenario.id);
  const isLastStep = stepIdx === SAKHI_STEPS.length - 1;

  const selectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setStepIdx(0);
    setCopied(false);
  };

  useEffect(() => { selectScenario(chosen); }, [chosen]);

  const handleRovingKey = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
    length: number,
    select: (next: number) => void,
    refs: (HTMLButtonElement | null)[]
  ) => {
    let next = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (index + 1) % length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (index - 1 + length) % length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = length - 1;
    }
    if (next >= 0) {
      event.preventDefault();
      select(next);
      refs[next]?.focus();
    }
  };

  const handleNextStep = () => {
    if (stepIdx < SAKHI_STEPS.length - 1) {
      setStepIdx((prev) => prev + 1);
    }
  };

  const handleStartOver = () => {
    setStepIdx(0);
    setCopied(false);
  };

  const handleApprove = () => {
    setApprovedIds((prev) => (prev.includes(scenario.id) ? prev : [...prev, scenario.id]));
  };

  const handleCopy = async () => {
    const text = `${scenario.outcomeTitle}\n\n${scenario.outcomeLines.join('\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const renderPanel = (id: ExecutionStageId) => {
    switch (id) {
      case 'say':
        return (
          <div>
            <p className="t-mono-meta" style={{ color: 'var(--signal-ion)', marginBottom: '12px' }}>
              You say
            </p>
            <h3 className="t-h3" style={{ fontWeight: 400, lineHeight: 1.4, color: '#F8F8F6' }}>
              “{scenario.userIntent}”
            </h3>
          </div>
        );

      case 'understands':
        return (
          <div>
            <p className="t-mono-meta" style={{ color: 'var(--signal-ion)', marginBottom: '12px' }}>
              Sakhi understands
            </p>
            <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.5, color: '#F8F8F6' }}>
              {scenario.understandingSummary}
            </p>
            <div className="demo-surface-box">
              <ul className="demo-list">
                {scenario.constraints.map((line) => (
                  <li key={line} className="demo-list-row" style={{ fontSize: '14px', color: '#C4C4CE' }}>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case 'works':
        return (
          <div>
            <p className="t-mono-meta" style={{ color: 'var(--signal-ion)', marginBottom: '12px' }}>
              Sakhi works
            </p>
            <div className="demo-surface-box" style={{ marginTop: '8px' }}>
              <ul className="demo-list">
                {scenario.executionSteps.map((s) => (
                  <li key={s.label} className="demo-list-row">
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 500, color: '#F8F8F6' }}>
                        {s.label}
                      </div>
                      <div style={{ fontSize: '14px', color: '#A0A0AB', marginTop: '3px' }}>
                        {s.detail}
                      </div>
                    </div>
                    <span className="demo-step-status">{s.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case 'approve':
        return (
          <div>
            <p className="t-mono-meta" style={{ color: 'var(--signal-ion)', marginBottom: '12px' }}>
              You approve
            </p>
            <h3 className="t-h3" style={{ color: '#F8F8F6' }}>{scenario.outcomeTitle}</h3>
            <div className="demo-surface-box">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {scenario.outcomeLines.map((line) => (
                  <p key={line} style={{ margin: 0, fontSize: '15px', lineHeight: 1.55, color: '#F8F8F6' }}>
                    {line}
                  </p>
                ))}
              </div>
              <p style={{ margin: '18px 0 0', paddingTop: '14px', borderTop: '1px solid #26262F', fontSize: '13px', color: '#A0A0AB' }}>
                {scenario.outcomeFooter}
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div>
      <div className="demo-header">
        <div style={{ maxWidth: '620px' }}>
          <h2 className="t-h2">Try a sample task</h2>
          <p className="t-lead" style={{ marginTop: '14px' }}>
            Pick a scenario and follow it from your words to a result you can check.
          </p>
        </div>
        <StatusBadge tone="preview" label="Beta · Sample data · No live AI connection" />
      </div>

      <div className="demo-tabs" role="tablist" aria-label="Task scenarios">
        {SAKHI_SCENARIOS.map((item, idx) => {
          const active = idx === scenarioIdx;
          return (
            <button
              key={item.id}
              ref={(el) => { scenarioRefs.current[idx] = el; }}
              type="button"
              role="tab"
              id={`scenario-tab-${item.id}`}
              aria-selected={active}
              aria-controls={`demo-panel-${scenario.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => selectScenario(idx)}
              onKeyDown={(e) =>
                handleRovingKey(e, idx, SAKHI_SCENARIOS.length, selectScenario, scenarioRefs.current)
              }
              className={`demo-tab-btn ${active ? 'is-active' : ''}`}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="sakhi-stage-shell">
        <div className="demo-stepper" role="tablist" aria-label="Workflow steps">
          {SAKHI_STEPS.map((st, idx) => {
            const active = idx === stepIdx;
            return (
              <button
                key={st.id}
                ref={(el) => { stepRefs.current[idx] = el; }}
                type="button"
                role="tab"
                id={`step-tab-${st.id}`}
                aria-selected={active}
                aria-controls={`demo-panel-${scenario.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setStepIdx(idx)}
                onKeyDown={(e) =>
                  handleRovingKey(e, idx, SAKHI_STEPS.length, setStepIdx, stepRefs.current)
                }
                className={`demo-step-tab ${active ? 'is-active' : ''}`}
              >
                {st.label}
              </button>
            );
          })}
        </div>

        <div
          key={`${scenario.id}-${step.id}`}
          id={`demo-panel-${scenario.id}`}
          role="tabpanel"
          aria-labelledby={`step-tab-${step.id}`}
          className="demo-body"
        >
          {renderPanel(step.id)}
        </div>

        <div className="demo-controls">
          <div className="demo-ctrl-group">
            {!isLastStep ? (
              <button type="button" onClick={handleNextStep} className="btn btn-primary btn-sm">
                Next step
              </button>
            ) : isApproved ? (
              <span className="demo-ctrl-approved" role="status">
                <Check size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Approved in this preview. Nothing was sent.</span>
              </span>
            ) : (
              <button type="button" onClick={handleApprove} className="btn btn-primary btn-sm">
                Approve draft
              </button>
            )}

            <button type="button" onClick={handleStartOver} className="btn btn-secondary btn-sm">
              Start over
            </button>
          </div>

          {isLastStep && (
            <button type="button" onClick={handleCopy} className="btn btn-secondary btn-sm">
              {copied ? <Check size={14} strokeWidth={1.8} aria-hidden="true" /> : <Copy size={14} strokeWidth={1.6} aria-hidden="true" />}
              <span>{copied ? 'Copied' : 'Copy text'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
