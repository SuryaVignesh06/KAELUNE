import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wordmark } from './BrandMark';
import { Robot } from './Robot';
import { Sculpture } from './Sculpture';

const slides = [
  {
    label: 'AI for everyday work',
    copy: 'We’re building Sakhi, an AI assistant that turns rough notes into plans and drafts you can review.',
    action: 'Watch the demo',
    href: '/#sakhi',
  },
  {
    label: 'Meet Sakhi',
    copy: 'Try four example tasks, from planning your morning to writing a difficult message.',
    action: 'Try examples',
    href: '/products/sakhi#demo',
  },
  {
    label: 'Human oversight',
    copy: 'Who checks the draft? Who decides what gets sent? Our design starts with you.',
    action: 'Responsible AI',
    href: '/innovation/responsible-ai',
  },
];

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  function changeSlide(direction: number) {
    setIndex((i) => (i + direction + slides.length) % slides.length);
  }

  return (
    <section className="masthead" data-surface="light" aria-label="Introducing KAELUNE">
      <div className="mast-grid">
        <div className="registration" aria-hidden="true"><i /><i /></div>
        <div className="mast-type">
          <div className="mast-ticks" aria-hidden="true" />
          <h1><span className="sr-only">KAELUNE</span><Wordmark /></h1>
          <div className="mast-ticks"><span key={index}>{slide.label}</span></div>
        </div>
        <div className="mast-stage">
          <div className="mast-info">
            <div className="mast-slide" aria-live="polite" aria-atomic="true">
              <div key={index}>
                <p>{slide.copy}</p>
                <Link className="action-link" to={slide.href}>
                  {slide.action}
                  {index === 0 ? <Play size={16} fill="currentColor" aria-hidden="true" /> : <ArrowUpRight size={19} aria-hidden="true" />}
                </Link>
              </div>
            </div>
            <a href="#sakhi" className="scroll-cue"><ArrowDown size={18} aria-hidden="true" />Scroll to explore</a>
          </div>
          <div className="mast-portrait" aria-hidden="true">
            <Robot scene={index} />
          </div>
          <div className="mast-side">
            <div className="mast-gallery">
              <div className="viewfinder" aria-hidden="true">
                <Sculpture index={index} />
                <i /><i /><i /><i />
              </div>
              <div className="slide-controls">
                <button type="button" aria-label="Previous slide" onClick={() => changeSlide(-1)}><ArrowLeft size={18} /></button>
                <span aria-label={`Slide ${index + 1} of ${slides.length}`}>0{index + 1} <b>/</b> 0{slides.length}</span>
                <button type="button" aria-label="Next slide" onClick={() => changeSlide(1)}><ArrowRight size={18} /></button>
              </div>
            </div>
            <div className="barcode" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
