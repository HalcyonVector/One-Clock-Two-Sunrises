import { renderToString } from 'react-dom/server';
import { Page } from './Page.jsx';
export { DAY } from './today';
export const render = () => renderToString(<Page />);
