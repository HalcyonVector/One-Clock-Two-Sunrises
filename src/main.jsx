import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@fontsource/rozha-one/latin-400.css';
import '@fontsource/mukta/latin-400.css';
import '@fontsource/mukta/latin-600.css';
import './page.css';
import { flushSync } from 'react-dom';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { Page } from './Page.jsx';
import { DAY } from './today';
const root = document.getElementById('root'),
  html = document.documentElement;
// the built page holds one day; keep it if that is the day to show, and draw afresh if not
if (html.dataset.built === DAY) hydrateRoot(root, <Page />);
else flushSync(() => createRoot(root).render(<Page />));
html.classList.remove('other-day');
