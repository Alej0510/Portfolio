import { defineConfig } from 'astro/config'
import react from '@astrojs/react'

// https://astro.build/config
export default defineConfig({
  // Fully static output: every route is prerendered to dist/ (same as the old Vite build).
  output: 'static',

  // Put all build-generated files under assets/ (Astro 7 hardcodes the island
  // chunk naming to [name].[hash].js and only lets us choose the directory).
  build: {
    assets: 'assets',
  },

  integrations: [react()],

  // Prefetch destination pages on link hover so client-side navigation feels instant
  // (replaces the old manual lazy-chunk prefetching in P3Menu).
  prefetch: true,

  vite: {
    build: {
      // Only asset file naming is honored for prerendered pages; island JS
      // chunk names are managed by Astro's own client build (build.assets).
      rollupOptions: {
        output: {
          assetFileNames: (assetInfo) => {
            const name = assetInfo.names?.[0] ?? assetInfo.name ?? ''
            if (name.endsWith('.css')) return 'assets/css/[name]-[hash][extname]'
            if (/\.(mp4|webm)$/i.test(name)) return 'assets/videos/[name]-[hash][extname]'
            if (/\.(mp3|wav|ogg)$/i.test(name)) return 'assets/audio/[name]-[hash][extname]'
            if (/\.(woff2?)$/i.test(name)) return 'assets/fonts/[name]-[hash][extname]'
            if (/\.(avif|webp|png|jpe?g|svg|gif|ico)$/i.test(name)) return 'assets/images/[name]-[hash][extname]'
            return 'assets/other/[name]-[hash][extname]'
          },
        },
      },
    },
  },
})
