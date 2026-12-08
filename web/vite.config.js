import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import automations from './plugins/vite-plugin-automations.js'

export default defineConfig({
  plugins: [react(), tailwindcss(), automations()],
  server: {
    port: 5173,
    // Náhled má být vždy na jedné adrese. Bez `strictPort` Vite při obsazeném
    // portu tiše odskočí na 5174, 5175… — a kdo si otevře 5173, kouká na starý
    // zapomenutý proces z minulého spuštění. Takhle místo toho rovnou spadne
    // s hláškou „Port 5173 is already in use“ a je vidět, co se děje.
    strictPort: true,
    // Bez tohohle se Vite na Windows pověsí jen na IPv6 (::1) a prohlížeč,
    // který si localhost přeloží na 127.0.0.1, dostane odmítnuté spojení.
    host: true,
    // Prohlížeč si otevírá Anna sama — dev server nikdy nevyskakuje okno.
    open: false,
    fs: {
      // web/ je root, ale katalog čte ze sousední automations/
      allow: ['..', '../..'],
    },
    watch: {
      // Vite hlídá celou složku web/ a u souboru, který si web nikde
      // neimportuje, umí jedinou věc: přenačíst celou stránku. Stačilo tedy
      // sáhnout na pomocný skript nebo na log serveru a otevřená karta
      // problikla. Tyhle soubory s obsahem webu nemají nic společného.
      ignored: ['**/scripts/**', '**/*.log', '**/*.vbs', '**/*.cmd', '**/dist/**'],
    },
  },
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1200,
  },
})
