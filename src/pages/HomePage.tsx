import { HomeHero } from '../components/HomeHero';
import { ProductsOverview, Questions } from '../components/HomeSections';
import { KaeluneIntro } from '../components/KaeluneIntro';
import { Maze } from '../components/Maze';
import { Roadmap } from '../components/Roadmap';
import { SakhiExpand } from '../components/SakhiExpand';
import { SakhiWorkflow } from '../components/SakhiWorkflow';
import { Team } from '../components/Team';
import { WhyExistsGrid } from '../components/WhyExistsGrid';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function HomePage() {
  useDocumentMeta(
    'KAELUNE — We build AI for real-world problems',
    'KAELUNE is an AI company based in India. AI should feel simple. Explore Sakhi and upcoming CA CRM.'
  );

  return (
    <div className="home">
      <HomeHero />
      <KaeluneIntro />
      <Maze />
      <SakhiExpand />
      <ProductsOverview />
      <SakhiWorkflow />
      <Roadmap />
      <Team />
      <Questions />
      <WhyExistsGrid />
    </div>
  );
}
