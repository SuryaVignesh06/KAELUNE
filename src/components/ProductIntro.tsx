import { ArrowDown, ArrowUpRight, Check, Mail, Mic } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import { SakhiMascot } from './SakhiMascot';

export function ProductIntro({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? 'h1' : 'h2';
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div className="product-intro intro-sakhi" ref={ref} data-visible={visible}>
      <div className="intro-copy">
        <div className="launch-line"><span>Expected by end of Jan 2027</span></div>
        <Title>About <em>Sakhi</em></Title>
        <h3>An AI companion on your desktop.</h3>
        <p>
          Say “Hey Sakhi” or type what’s on your plate. This desktop widget helps you
          plan your day, turn meeting notes into clear tasks and draft replies you approve before
          sharing.
        </p>
        <div className="intro-actions">
          <Link className="glass-button primary-preview" to="#widget-preview">
            Try the widget <ArrowDown />
          </Link>
          <Link to={standalone ? '#demo' : '/products/sakhi'}>
            {standalone ? 'More examples' : 'Explore Sakhi'} <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
      <div className="intro-art" aria-hidden="true">
        <div className="intro-sun" />
        <div className="intro-mascot-stage">
          <span className="mascot-ring-outer" />
          <div className="intro-mascot-disc">
            <SakhiMascot color="#ffffff" size="56%" listening />
          </div>
        </div>
        <div className="intro-note note-one"><Mic />Listening…<Check /></div>
        <div className="intro-note note-two"><Mail />Draft ready to review</div>
      </div>
    </div>
  );
}
