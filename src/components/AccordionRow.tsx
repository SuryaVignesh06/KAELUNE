import { Plus } from 'lucide-react';
import { useState, type ReactNode } from 'react';

interface AccordionRowProps {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function AccordionRow({ title, defaultOpen = false, children }: AccordionRowProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="accordion-item">
      <button
        type="button"
        className="accordion-trigger"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <div className="accordion-trigger-main">
          <div className="t-h3" style={{ fontSize: '20px' }}>{title}</div>
        </div>
        <Plus className="accordion-icon" strokeWidth={1.5} aria-hidden="true" />
      </button>
      <div inert={!open} className={`accordion-body ${open ? 'is-open' : ''}`}>
        <div className="accordion-body-inner">
          <div className="accordion-content">{children}</div>
        </div>
      </div>
    </div>
  );
}
