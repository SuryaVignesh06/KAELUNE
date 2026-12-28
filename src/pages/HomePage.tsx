import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AccordionRow } from '../components/AccordionRow';
import { HomeHero } from '../components/HomeHero';
import {
  CollaborationSection,
  CompanyOverviewSection,
  EverydayImpactSection,
  PrinciplesSection,
  TechnologySection,
} from '../components/HomeSections';
import { Reveal } from '../components/Reveal';
import { SakhiStory } from '../components/SakhiStory';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const questions = [
  {
    title: 'Can I use Sakhi today?',
    answer: 'Sakhi is in development. You can explore four sample tasks on the product page without creating an account. A public release date and pricing have yet to be announced.',
    link: 'Explore the preview', to: '/products/sakhi#demo',
  },
  {
    title: 'Does the preview use my data?',
    answer: 'The walkthrough uses sample notes stored on this site. It doesn’t connect to your email, read your files or ask you to upload anything.',
    link: 'Read the privacy policy', to: '/legal/privacy',
  },
  {
    title: 'Can Sakhi send a message for me?',
    answer: 'This preview only shows a draft. You can copy it and make changes in your own app. We’re designing Sakhi to ask for your approval before taking action outside the app.',
    link: 'How we approach AI', to: '/innovation/responsible-ai',
  },
  {
    title: 'Who is building Sakhi?',
    answer: 'KAELUNE is an independent AI product company. Sakhi is our first product. We share what we’re building and the decisions behind it in our journal.',
    link: 'Read our insights', to: '/insights',
  },
];

export function HomePage() {
  useDocumentMeta(
    'KAELUNE — Meet Sakhi, an AI assistant in development',
    'See how Sakhi turns meeting notes into a draft you can review. Explore the KAELUNE product preview using sample tasks.'
  );

  return (
    <div className="home">
      <HomeHero />
      <SakhiStory />
      <CompanyOverviewSection />
      <EverydayImpactSection />
      <TechnologySection />
      <PrinciplesSection />
      <CollaborationSection />
      <section className="band answers" data-surface="light" aria-labelledby="answers-title">
        <Reveal>
          <p className="chapter">Common questions</p>
          <h2 id="answers-title">Before you<br /> try Sakhi<span>.</span></h2>
        </Reveal>
        <div className="hairline-list">
          {questions.map(({ title, answer, to, link }, i) => (
            <AccordionRow key={title} title={title} defaultOpen={i === 0}>
              <p className="t-body">{answer}</p>
              <Link className="text-link" to={to}>{link}<ArrowUpRight size={16} /></Link>
            </AccordionRow>
          ))}
        </div>
      </section>
    </div>
  );
}
