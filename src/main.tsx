import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import '@fontsource-variable/geist';
import '@fontsource-variable/newsreader/standard.css';
import '@fontsource-variable/newsreader/standard-italic.css';
import '@fontsource-variable/caveat';
import '@fontsource-variable/geist-mono';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './styles/tokens.css';
import './styles/global.css';
import './styles/components.css';
import './styles/home.css';
import './styles/story.css';
import './styles/home-sections.css';
import './styles/garden.css';
import './styles/practice.css';
import './styles/workforce.css';
import './styles/studio.css';
import './styles/site.css';
import './styles/loopsii.css';
import './styles/chapters.css';
import './styles/products.css';
import './styles/productWheel.css';
import './styles/train.css';

document.documentElement.style.setProperty(
  '--logo-url',
  `url("${import.meta.env.BASE_URL}kaelune-logo.png")`
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
);
