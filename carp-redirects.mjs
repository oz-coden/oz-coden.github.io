import {mkdirSync,writeFileSync} from 'node:fs'
import {dirname} from 'node:path'

// Public URLs at the time of the move. Future pages only need the new path.
const documents=[
  'CHANGELOG-JP.html', 'CONTRIBUTING.html', 'Carp-JP.html', 'GLOSSARY.html', 'README.html',
  'TRANSLATION.html', 'api/README.html', 'docs/CInterop-JP.html', 'docs/Contributing-JP.html',
  'docs/Derive-JP.html', 'docs/Drop-JP.html', 'docs/DynamicSemantics-JP.html',
  'docs/Embedded-JP.html', 'docs/EvaluatorVM-JP.html', 'docs/Format_Strings-JP.html',
  'docs/HowToRunCode-JP.html', 'docs/Install-JP.html', 'docs/LanguageGuide-JP.html',
  'docs/Libraries-JP.html', 'docs/Macros-JP.html', 'docs/Manual-JP.html', 'docs/Memory-JP.html',
  'docs/Multimedia-JP.html', 'docs/Quasiquotation-JP.html', 'docs/ReleaseChecklist-JP.html',
  'docs/Terminology-JP.html', 'docs/Tooling-JP.html', 'docs/core/README-JP.html',
  'docs/hacking-JP.html', 'docs/index-JP.html', 'docs/patterns-JP.html', 'index.html',
]
const reference=[
  'Array.html', 'Bench.html', 'Bool.html', 'Byte.html', 'Char.html', 'Control.html', 'Debug.html',
  'Derive.html', 'Double.html', 'Dynamic.Debug.html', 'Dynamic.List.html', 'Dynamic.Map.html',
  'Dynamic.Pair.html', 'Dynamic.Path.html', 'Dynamic.Project.html', 'Dynamic.Random.html',
  'Dynamic.String.html', 'Dynamic.Symbol.html', 'Dynamic.html', 'Float.html', 'Function.html',
  'Geometry.html', 'Globals in ControlMacros.carp.html', 'Globals in Macros.carp.html', 'IO.Raw.html',
  'IO.html', 'Int.html', 'Introspect.html', 'Long.html', 'Map.html', 'Maybe.html', 'Opaque.html',
  'Pair.html', 'Pattern.MatchResult.html', 'Pattern.html', 'Phantom.html', 'Pointer.html',
  'Quadruple.html', 'Quasiquote.html', 'Result.html', 'StaticArray.html', 'Statistics.html',
  'String.html', 'System.html', 'Test.html', 'Triple.html', 'Unit.html', 'Vector2.html',
  'Vector3.html', 'VectorN.html', 'index.html',
]

export function writeCarpRedirects(){
 const files=[...documents,...reference.map(name=>'api/core/'+name)]
 for (const file of files){
  const path='carp-language-documents-for-japanese/'+file
  const target='https://github.oz-coden.com/carp-docs-ja/'+file.replace(/index\.html$/,'').split('/').map(encodeURIComponent).join('/')
  mkdirSync(dirname(path),{recursive:true})
  writeFileSync(path,`<!doctype html>
<html lang="ja"><head>
<meta charset="utf-8">
<title>Carp 日本語ドキュメントの移転先</title>
<link rel="canonical" href="${target}">
<script>location.replace(document.querySelector('link[rel=canonical]').href + location.search + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=${target}"></noscript>
</head><body><a href="${target}">移転先のドキュメントを開く</a></body></html>
`)
 }
}
