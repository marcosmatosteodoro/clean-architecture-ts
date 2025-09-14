import i18next from 'i18next';
import Backend from 'i18next-fs-backend';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const i18n = i18next.createInstance();

i18n.use(Backend).init({
  fallbackLng: 'pt',
  preload: ['pt', 'en'],
  backend: {
    loadPath: path.join(__dirname, 'locales/{{lng}}/translation.json'),
  },
  debug: false,
});
