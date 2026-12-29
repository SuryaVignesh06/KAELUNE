import { HomeHero } from '../components/HomeHero';
import { FinanceIllustration } from '../components/FinanceIllustration';
import { Team } from '../components/Team';
import { Features } from '../components/Features';
import { PracticePreview, Questions, SakhiLaunch } from '../components/HomeSections';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function HomePage() {
  useDocumentMeta('KAELUNE — AI for real-world problems', 'KAELUNE is an AI company based in India. Explore CA CRM for chartered accountants and Sakhi, a desktop assistant for everyday tasks.');
  return (
    <div className="home">
      <HomeHero/>
      <FinanceIllustration/>
      <PracticePreview/>
      <Features/>
      <SakhiLaunch/>
      <Team/>
      <Questions/>
    </div>
  );
}
