// Copies the files visitors need into dist/, which Cloudflare publishes.
import { cpSync, mkdirSync, readFileSync, rmSync } from 'node:fs'

JSON.parse(readFileSync('content.json', 'utf8')) // stop here if content.json has a typo

rmSync('dist', { recursive: true, force: true })
mkdirSync('dist')
for (const item of ['index.html', 'xray.html', 'content.json', 'favicon.svg', 'img']) cpSync(item, `dist/${item}`, { recursive: true })
console.log('Site copied to dist/')
