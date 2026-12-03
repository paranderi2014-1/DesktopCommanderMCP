import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The preview proxy forwards an external hostname, so the dev server accepts
// any host in this sandbox environment.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: true,
    hmr: { clientPort: 443, protocol: 'wss' }
  }
});
