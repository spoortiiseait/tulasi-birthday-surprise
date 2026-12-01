import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

// Photos T1.jpeg–T14.jpeg live in the project root alongside package.json.
// This plugin serves them at /photos/T*.jpeg in dev, and copies them into
// dist/photos/ during the production build — without moving the originals.
const rootPhotosPlugin = () => {
  const ROOT = path.resolve(__dirname);
  const PHOTO_RE = /^(?:\/tulasi-birthday-surprise)?\/photos\/(T\d+\.jpeg)$/;

  return {
    name: 'serve-root-photos',

    // Dev: intercept /photos/T*.jpeg and stream from project root
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const cleanUrl = (req.url || '').split('?')[0];
        const m = cleanUrl.match(PHOTO_RE);
        if (!m) return next();
        const filePath = path.join(ROOT, m[1]);
        if (!fs.existsSync(filePath)) return next();
        res.setHeader('Content-Type', 'image/jpeg');
        res.setHeader('Cache-Control', 'no-cache');
        fs.createReadStream(filePath).pipe(res);
      });
    },

    // Build: copy T1.jpeg–T14.jpeg into dist/photos/
    closeBundle() {
      const destDir = path.join(ROOT, 'dist', 'photos');
      if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
      for (let i = 1; i <= 14; i++) {
        const src = path.join(ROOT, `T${i}.jpeg`);
        const dest = path.join(destDir, `T${i}.jpeg`);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, dest);
          console.log(`  copied T${i}.jpeg → dist/photos/`);
        }
      }
    },
  };
};

export default defineConfig({
  base: '/tulasi-birthday-surprise/',
  plugins: [react(), rootPhotosPlugin()],
});
