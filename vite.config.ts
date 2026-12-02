import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

function staticAssetsPlugin(): Plugin {
  const rootImagesDir = path.resolve(__dirname, 'images');
  const rootAssetsDir = path.resolve(__dirname, 'assets');

  return {
    name: 'static-site-assets',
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
              : ext === '.svg'
                ? 'image/svg+xml'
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
      if (!fs.existsSync(distDir)) return;
      if (fs.existsSync(rootImagesDir)) {
        fs.cpSync(rootImagesDir, path.resolve(distDir, 'images'), {recursive: true, force: true});
      }
      if (fs.existsSync(path.join(rootAssetsDir, 'js'))) {
        fs.cpSync(path.join(rootAssetsDir, 'js'), path.resolve(distDir, 'assets/js'), {
          recursive: true,
          force: true,
        });
      }
      const rootReadme = path.resolve(__dirname, 'README.md');
      if (fs.existsSync(rootReadme)) {
        fs.copyFileSync(rootReadme, path.resolve(distDir, 'README.md'));
      }
      const rootFavicon = path.resolve(__dirname, 'favicon.ico');
      if (fs.existsSync(rootFavicon)) {
        fs.copyFileSync(rootFavicon, path.resolve(distDir, 'favicon.ico'));
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [staticAssetsPlugin()],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
