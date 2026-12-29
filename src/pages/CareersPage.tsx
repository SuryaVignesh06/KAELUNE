import { ArrowDown, ArrowUpRight, MessageCircle, MousePointer2, SquareCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CareerForm } from '../components/CareerForm';
import { CAREER_OPENINGS } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import '../styles/careers.css';

function Sketch() {
  return (
    <div className="work-sketch" aria-hidden="true">
      <div className="work-note"><MessageCircle />Can we meet on Thursday?</div>
      <div className="work-note"><SquareCheck />Ask Rohan what time works.</div>
      <svg viewBox="0 0 350 280" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <path d="M48 171 C32 246 145 247 111 205 S48 269 166 249 M150 240 L168 249 155 263" />
        <path d="M253 88l14 -31M269 101l32 -13M233 78l-1 -16" />
      </svg>
      <MousePointer2 fill="currentColor"/>
    </div>
  );
}

export function CareersPage() {
  useDocumentMeta('Careers at KAELUNE', 'Learn about the team building Sakhi Beta and FinIntel in India and see current opportunities at KAELUNE.');
  return (
    <div className="careers">
      <section className="careers-intro">
        <div>
          <span>Careers at KAELUNE</span>
          <h1>Build AI for <em>everyday work.</em></h1>
          <p>We’re a team in India building Sakhi Beta and FinIntel. Our work starts with small moments, like turning a rough voice note into a reply someone can check and send.</p>
          <a href="#openings">Current openings <ArrowDown size={18}/></a>
        </div>
        <Sketch />
      </section>
      <section id="openings" className="careers-open">
        <h2>Current openings</h2>
        <div>
          {CAREER_OPENINGS.length > 0 ? CAREER_OPENINGS.map(role => (
            <article key={role.id}>
              <h3>{role.title}</h3>
              <p>{role.type} · {role.location}</p>
              <a href={role.applyUrl}>View role <ArrowUpRight size={18}/></a>
            </article>
          )) : (
            <>
              <h3>There are no open roles listed right now.</h3>
              <p>We’ll post new positions here with the location, responsibilities and how to apply. In the meantime, you can explore our products or ask the team a question.</p>
              <Link to="/products">Explore our products <ArrowUpRight size={18}/></Link>
              <a href="#introduce">Introduce yourself <ArrowUpRight size={18}/></a>
            </>
          )}
        </div>
      </section>
      <CareerForm />
    </div>
  );
}
