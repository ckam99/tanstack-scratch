// vite.config.ts
import { defineConfig } from 'vite'
import tsConfigPaths from 'vite-tsconfig-paths'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
    tsConfigPaths(),
    tanstackStart({
      srcDirectory: 'src',
      router:{
        routesDirectory:  "app/routes",
        generatedRouteTree: 'routeTree.gen.ts',
      },
    }),
    // react's vite plugin must come after start's vite plugin
    viteReact(),
    tailwindcss()
  ],
})