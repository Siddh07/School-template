import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Automatically match GitHub repository name when building in GitHub Actions
const repoName = process.env.GITHUB_REPOSITORY
  ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
  : '/School-template/'

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? repoName : '/',
  plugins: [react()],
}))
