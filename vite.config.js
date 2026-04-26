import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/EgyMedChain_Login_01/',
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
});
//# sourceMappingURL=vite.config.js.map