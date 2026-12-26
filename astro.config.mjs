import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kindergarten-auringen.de',
  redirects: {
    '/antrag': '/mitgliedsantrag.pdf',
    '/anmeldung': 'https://form.typeform.com/to/GYjZPiFt',
  },
});
