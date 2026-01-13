import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    //
    host: '26.89.170.248', // ваш конкретный IP
    port: 5173,
  },
});
