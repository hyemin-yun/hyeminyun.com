import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { PAGE_META, metaTags } from './src/content/seo.ts'

// 빌드 후 dist/index.html을 페이지 수만큼 복사하고, 각 복사본의 제목·설명·OG 태그를 그 페이지 것으로 바꿔요.
// 예: dist/work/coui/index.html. Vercel은 파일이 있으면 그 파일을 먼저 보내서,
// 링크 미리보기 봇도 페이지별 문구를 읽어요. 화면은 지금처럼 React가 그려요.
function pageMeta(): Plugin {
  let outDir = 'dist'
  return {
    name: 'page-meta',
    apply: 'build',
    configResolved(c) {
      outDir = resolve(c.root, c.build.outDir)
    },
    closeBundle() {
      const base = readFileSync(resolve(outDir, 'index.html'), 'utf8')
      const head = /<!--meta-->[\s\S]*?<!--\/meta-->/
      if (!head.test(base)) throw new Error('index.html에 <!--meta--> 자리가 없어요')
      for (const m of PAGE_META) {
        const html = base.replace(head, `<!--meta-->\n    ${metaTags(m)}\n    <!--/meta-->`)
        const file = resolve(outDir, `.${m.path}`, 'index.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageMeta()],
})
