import { generateSW } from 'workbox-build';

const { count, size, warnings } = await generateSW({
  cacheId: 'fun-phone-web',
  cleanupOutdatedCaches: true,
  clientsClaim: true,
  directoryIndex: 'index.html',
  globDirectory: 'dist',
  globIgnores: [
    'assets/app/**',
    'assets/video/**',
    'assets/store/{pt,fr,de}/**',
    'features/*/index.html',
    '{es,pt,fr,de}/**',
    'assets/screenshots/**',
    'service-worker.js',
  ],
  globPatterns: [
    '**/*.{html,css,js,webmanifest,webp,svg,woff2,png,jpg}',
    'licenses/*.txt',
  ],
  inlineWorkboxRuntime: true,
  // Module pages, the other languages and the media of the demos are kept as they are visited, not
  // downloaded up front. Base.astro stores the first page of a visit, which loads before this worker does.
  runtimeCaching: [
    {
      urlPattern: ({ request, url }) => request.mode === 'navigate' && /\/(?:(?:es|pt|fr|de)\/.*|features\/[^/]+\/)$/.test(url.pathname),
      handler: 'NetworkFirst',
      options: { cacheName: 'fun-phone-web-pages', networkTimeoutSeconds: 4 },
    },
    {
      urlPattern: /\/assets\/(?:app|store|video)\/.+\.(?:webp|svg)$/,
      handler: 'StaleWhileRevalidate',
      options: { cacheName: 'fun-phone-web-app-media', expiration: { maxEntries: 120 } },
    },
  ],
  maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
  mode: 'production',
  skipWaiting: true,
  sourcemap: false,
  swDest: 'dist/service-worker.js',
});

for (const warning of warnings) console.warn(warning);
console.log(`PWA service worker generated: ${count} files, ${size} bytes precached.`);
