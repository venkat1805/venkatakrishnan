import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Relative base: works on username.github.io/repo-name and on custom domains.
export default defineConfig({ plugins: [react()], base: './' })
