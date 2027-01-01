import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

function copyStaticFilesPlugin() {
  const staticFiles = [
    'portals.html',
    'preview.html',
    'app.js',
    'access-links.js',
    'admin-auth-email.js',
    'admin-player-manager.js',
    'enhancements.js',
    'firebase-applet-config.json',
    'firebase-backend.js',
    'firebase-config.js',
    'firebase-login.js',
    'firebase-modular.js',
    'forms-v6821.js',
    'gallery-v686.js',
    'rdm-global-mini.js',
    'rdm-pwa.js',
    'rdm-v6901.js',
    'rdm-v6902.js',
    'qr-lite.js',
    'live-score.js',
    'premium-select.js',
    'rdm-matchday-suite.js',
    'rdm-apple-suite.js',
    'rdm-pro-redesign.js',
    'rdm-desk-decor.js',
    'updates.js',
    'v6.js',
    'style.css',
    'site.webmanifest',
    'sw.js',
    'favicon.ico',
    'favicon-32x32.png',
    'favicon-48x48.png',
    'favicon-96x96.png',
    'favicon-144x144.png',
    'pwa-192x192.png',
    'pwa-512x512.png',
    'pwa-maskable-512x512.png',
    'apple-touch-icon.png',
    'robots.txt',
    'sitemap.xml',
    'version.json',
    'metadata.json',
    'googlecd319e61dfe51dd1.html'
  ];
  const staticDirs = ['assets', 'src/assets', 'ota'];

  function copyDir(src, dest) {
    if (!fs.existsSync(src)) return;
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
      const s = path.join(src, entry.name);
      const d = path.join(dest, entry.name);
      if (entry.isDirectory()) copyDir(s, d);
      else fs.copyFileSync(s, d);
    }
  }

  return {
    name: 'rdm-copy-static',
    writeBundle(options) {
      const outDir = options.dir || path.resolve(process.cwd(), 'dist');
      for (const file of staticFiles) {
        const srcPath = path.resolve(process.cwd(), file);
        if (fs.existsSync(srcPath)) {
          fs.copyFileSync(srcPath, path.join(outDir, file));
        }
      }
      for (const dir of staticDirs) {
        copyDir(path.resolve(process.cwd(), dir), path.join(outDir, dir));
      }
      const distIndex = path.join(outDir, 'index.html');
      if (fs.existsSync(distIndex)) {
        let html = fs.readFileSync(distIndex, 'utf8');
        html = html
          .replace(/(?:\.?\/)?assets\/site-[^"']+\.webmanifest(?:\?[^"']*)?/g, 'site.webmanifest?v=38000')
          .replace(/(?:\.?\/)?assets\/favicon-32x32-[^"']+\.png(?:\?[^"']*)?/g, 'favicon-32x32.png?v=38000')
          .replace(/(?:\.?\/)?assets\/pwa-192x192-[^"']+\.png(?:\?[^"']*)?/g, 'pwa-192x192.png?v=38000')
          .replace(/(?:\.?\/)?assets\/apple-touch-icon-[^"']+\.png(?:\?[^"']*)?/g, 'apple-touch-icon.png?v=38000')
          .replace(/(?:\.?\/)?assets\/rdm-logo-[^"']+\.png(?:\?[^"']*)?/g, 'assets/rdm-logo.png?v=38000')
          .replace(/(?:\.?\/)?assets\/hero_cricket_stadium_action_[^"']+\.jpg(?:\?[^"']*)?/g, 'src/assets/images/hero_cricket_stadium_action_1796305990277.jpg')
          .replace(/(?:\.?\/)?assets\/craft_cricket_gear_editorial_[^"']+\.jpg(?:\?[^"']*)?/g, 'src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg')
          .replace(/(?:\.?\/)?assets\/club_victory_gallery_scene_[^"']+\.jpg(?:\?[^"']*)?/g, 'src/assets/images/club_victory_gallery_scene_1796305990889.jpg')
          .replace(/(?:\.?\/)?assets\/portals_club_pavilion_[^"']+\.jpg(?:\?[^"']*)?/g, 'src/assets/images/portals_club_pavilion_1796305991604.jpg');
        const hasCss = /<link[^>]+rel=["']stylesheet["'][^>]+(?:style\.css|assets\/index-[^"']+\.css)/i.test(html);
        if (!hasCss) {
          const srcIndex = path.resolve(process.cwd(), 'index.html');
          const srcHtml = fs.existsSync(srcIndex) ? fs.readFileSync(srcIndex, 'utf8') : '';
          const match = srcHtml.match(/href=["'](style\.css(?:\?[^"']*)?)["']/i);
          const href = match ? match[1] : 'style.css?v=70.0.52';
          html = html.replace(
            '</head>',
            `  <link rel="stylesheet" href="${href}">\n</head>`
          );
        }
        fs.writeFileSync(distIndex, html, 'utf8');
      }
    }
  };
}

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true,
    hmr: false,
    ws: false,
    watch: {
      ignored: [
        '**/android/**',
        '**/android-web/**',
        '**/dist/**',
        '**/dist-android/**',
        '**/ota/**'
      ]
    }
  },
  preview: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  plugins: [copyStaticFilesPlugin()]
});
