import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({plugins:[react(),VitePWA({registerType:'autoUpdate',includeAssets:['favicon.svg'],manifest:{name:'GMH Clinical Reference',short_name:'GMH Clinical',description:'مرجع سريري سريع للأخصائي النفسي',theme_color:'#0d7377',background_color:'#f6faf9',display:'standalone',dir:'rtl',lang:'ar',icons:[{src:'favicon.svg',sizes:'any',type:'image/svg+xml',purpose:'any maskable'}]},workbox:{navigateFallback:'index.html',globPatterns:['**/*.{js,css,html,png,svg,woff2}']}})]});
