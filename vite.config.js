import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular';

export default defineConfig({
  plugins: [angular()],
  server: {
    port: 4200,
    allowedHosts: ['.ngrok-free.app'], // allow all ngrok domains
    host: true, // 👈 important for external access
  },
});
