import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

const VIRTUAL_IMAGES_ID = 'virtual:uploaded-images';
const RESOLVED_VIRTUAL_IMAGES_ID = '\0' + VIRTUAL_IMAGES_ID;

function scanImageDirectory(baseDir: string, urlPrefix: string, map: Record<string, string>) {
  if (!fs.existsSync(baseDir)) return;
  const entries = fs.readdirSync(baseDir, {withFileTypes: true});
  for (const entry of entries) {
    const fullPath = path.join(baseDir, entry.name);
    if (entry.isDirectory()) {
      scanImageDirectory(fullPath, `${urlPrefix}/${entry.name}`, map);
    } else if (/\.(webp|jpg|jpeg|png)$/i.test(entry.name)) {
      const baseName = entry.name.replace(/\.(webp|jpg|jpeg|png)$/i, '');
      // Prefer .webp if both exist
      if (!map[baseName] || /\.webp$/i.test(entry.name)) {
        map[baseName] = `${urlPrefix}/${entry.name}`;
      }
    }
  }
}

function uploadedImagesPlugin(): Plugin {
  const rootImagesDir = path.resolve(__dirname, 'images');
  const publicImagesDir = path.resolve(__dirname, 'public/images');

  return {
    name: 'uploaded-images-registry',
    resolveId(id) {
      if (id === VIRTUAL_IMAGES_ID) {
        return RESOLVED_VIRTUAL_IMAGES_ID;
      }
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_IMAGES_ID) {
        const imageMap: Record<string, string> = {};
        scanImageDirectory(rootImagesDir, './images', imageMap);
        scanImageDirectory(publicImagesDir, './images', imageMap);
        return `export default ${JSON.stringify(imageMap)};`;
      }
    },
    configureServer(server) {
      server.middlewares.use('/images', (req, res, next) => {
        if (!req.url) return next();
        const cleanUrl = req.url.split('?')[0].replace(/^\/+/, '');
        const candidate = path.resolve(rootImagesDir, cleanUrl);
        if (!candidate.startsWith(rootImagesDir)) return next();
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          const ext = path.extname(candidate).toLowerCase();
          const mime =
            ext === '.webp'
              ? 'image/webp'
              : ext === '.png'
                ? 'image/png'
                : ext === '.jpg' || ext === '.jpeg'
                  ? 'image/jpeg'
                  : 'application/octet-stream';
          res.setHeader('Content-Type', mime);
          fs.createReadStream(candidate).pipe(res);
          return;
        }
        next();
      });
    },
    closeBundle(error?: Error) {
      if (error) return;
      const distDir = path.resolve(__dirname, 'dist');
      if (fs.existsSync(distDir) && fs.existsSync(rootImagesDir)) {
        fs.cpSync(rootImagesDir, path.resolve(distDir, 'images'), {recursive: true, force: true});
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      uploadedImagesPlugin(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
