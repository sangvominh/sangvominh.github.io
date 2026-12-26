import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './', // tương đối: chạy được cả ở <user>.github.io lẫn <user>.github.io/<repo>
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // CV giữ địa chỉ cố định /cv.pdf và /cv-vi.pdf, để link đã gửi cho người khác luôn mở bản mới nhất.
        assetFileNames: (a) => (a.names.some((n) => n === 'cv.pdf' || n === 'cv-vi.pdf') ? '[name][extname]' : 'assets/[name]-[hash][extname]'),
      },
    },
  },
  test: { include: ['src/**/*.test.ts'] },
});
