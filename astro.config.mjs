import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kindergarten-auringen.de',
  redirects: {
    '/antrag': 'https://form.typeform.com/to/GYjZPiFt',
    '/anmeldung': 'https://form.typeform.com/to/GYjZPiFt',
  },
});
