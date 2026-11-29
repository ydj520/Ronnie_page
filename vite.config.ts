import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 部署到 GitHub Pages：仓库 ydj520/Ronnie_page 是「项目页」，
// 站点实际挂载在 https://ydj520.github.io/Ronnie_page/ 之下，
// 因此构建产物的资源路径必须带上 /Ronnie_page/ 前缀。
// 本地开发仍用根路径，避免 http://localhost:5173/ 访问不到资源。
export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  base: command === 'build' || isPreview ? '/Ronnie_page/' : '/',
}))
