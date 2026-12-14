import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://web-portfolio-igb0.netlify.app',
    video: true,
    supportFile: false,
    defaultCommandTimeout: 60000,
    requestTimeout: 60000,
    responseTimeout: 60000,
  },
});
