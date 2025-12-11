import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: parseInt(process.env.ADMIN_PORT || '3002', 10),
    host: '0.0.0.0',
  },
});
