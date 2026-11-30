import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-700.css';
import './styles/tokens.css';
import './styles/base.css';
import { render } from 'preact';
import { App } from './app';

render(<App />, document.getElementById('app')!);
