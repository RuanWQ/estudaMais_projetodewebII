import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const manifest = {
  name: 'Estuda Mais',
  short_name: 'Estuda Mais',
  description: 'Organize e acompanhe suas tarefas de estudo.',
  start_url: '/',
  display: 'standalone',
  background_color: '#0b0d10',
  theme_color: '#2563eb',
  icons: [{ src: '/icone.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
};

function pwaFiles() {
  return {
    name: 'estuda-mais-pwa-files',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'manifest.webmanifest', source: JSON.stringify(manifest, null, 2) });
      this.emitFile({ type: 'asset', fileName: 'icone.svg', source: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="110" fill="#2563eb"/><path d="M142 126h228v44H142zm0 108h228v44H142zm0 108h148v44H142z" fill="#fff"/><path d="m338 340 30 30 62-70" fill="none" stroke="#93c5fd" stroke-linecap="round" stroke-linejoin="round" stroke-width="24"/></svg>` });
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: `const CACHE = 'estuda-mais-v1';\nconst APP_FILES = ['/', '/manifest.webmanifest', '/icone.svg'];\nself.addEventListener('install', (event) => { event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(APP_FILES))); self.skipWaiting(); });\nself.addEventListener('activate', (event) => { event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim())); });\nself.addEventListener('fetch', (event) => { const url = new URL(event.request.url); if (event.request.method !== 'GET' || url.origin !== self.location.origin) return; event.respondWith(fetch(event.request).then((response) => { if (response.ok) { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(event.request, copy)); } return response; }).catch(() => caches.match(event.request).then((cached) => cached || (event.request.mode === 'navigate' ? caches.match('/') : Response.error())))); });` });
    },
  };
}

export default defineConfig({ plugins: [react(), pwaFiles()] });
