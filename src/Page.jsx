import { Theme } from '@astryxdesign/core/theme';
import { skyTheme } from './theme';
import App from './App.jsx';
// the build renders this to HTML and the browser takes over from there, so both must use it
export const Page = () => (
  <Theme theme={skyTheme} mode="light">
    <App />
  </Theme>
);
