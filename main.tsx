import {createRoot} from 'react-dom/client';
import {I18nProvider} from './i18n';
import App from './App';
import './styles.css';
// No StrictMode on purpose: the WebGL scene is created once per mount.
createRoot(document.getElementById('root')!).render(<I18nProvider><App/></I18nProvider>);
