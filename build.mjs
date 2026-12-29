import {copyFileSync,writeFileSync,readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
import {writeCarpRedirects} from './carp-redirects.mjs'

const ui=resolve(process.argv[2]||'../oz-coden.com/shared/ui')
const {header,mainTarget,footer,row,iconLink,directoryTags}=await import(pathToFileURL(resolve(ui,'site.mjs')))
assert.equal(readFileSync('CNAME','utf8').trim(),'github.oz-coden.com')
for (const name of ['ui.css','ui.js']) copyFileSync(resolve(ui,name),'assets/'+name)
const pages=JSON.parse(readFileSync(resolve(ui,'github-pages.json'),'utf8'))
const github='https://github.com/oz-coden'
const projects=[
  ['ガイド','Simpludify','TypeScriptで2Dゲームを作るためのガイドとサンプル。','/Simpludify/','blue'],
  ['開発資料','Hagent','AIエージェントを組み立てるパッケージの対応バージョンを確認。','/Hagent/','blue'],
  ['日本語訳','Carp','プログラミング言語Carpのドキュメントを日本語で読む。','/carp-docs-ja/','violet'],
  ['ゲーム','Run To Exit','二人分の動きを組み立てて、パズルの出口を目指す。','/Run-To-Exit/','green'],
  ['ゲーム','Straidhold','味方AIと拠点を奪い合う、見下ろし型の5対5アクション。','/Straidhold/','green'],
  ['ツール','Webツール一覧','文章の編集、データ変換、コードのプレビューなど。','https://tools.oz-coden.com/','orange'],
  ['ソース','GitHub','公開リポジトリや開発中のコードを見る。',github+'?tab=repositories','blue']
]
function page(route,items,more){
 const {title,description}=pages[route]
 const path=route==='/'?'index.html':route.slice(1)
 const html=`<!doctype html>
<html lang="ja"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | oz-coden</title>
<meta name="description" content="${description}">
${directoryTags('github',route,title,description)}
${iconLink}
<link rel="stylesheet" href="/assets/ui.css">
<script src="/assets/ui.js"></script>
</head><body>
${header({site:'github',source:github,home:'https://oz-coden.com/'})}
<main ${mainTarget} class="ui-main ui-directory">
<div class="ui-heading"><p class="ui-eyebrow">GitHub Pages</p>
<h1>${title}<span>.</span></h1><p class="ui-description">${description}</p></div>
<div class="ui-list">${items.map(([group,title,description,href,color])=>row({group,title,description,href,color})).join('\n')}</div>
<p class="ui-note">${more}</p>
</main>
${footer('github')}
</body></html>\n`
 assert(!/dotonnect|undefined/i.test(html))
 assert.equal(new Set(items.map(item=>item[3])).size,items.length)
 writeFileSync(path,html)
}
page('/',projects,'<a href="/about.html">作者について</a>')
page('/about.html',[
  ['プロフィール','GitHub','開発しているものと、関心のある技術。',github,'blue'],
  ['連絡先','リンク集','XやGitHubなど、活動している場所の一覧。','https://link.oz-coden.com/','green']
],'<a href="/">公開資料とデモに戻る</a>')
writeCarpRedirects()
