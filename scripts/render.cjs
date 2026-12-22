// Usage: node render.cjs report.json output-directory [face hair makeup outfit]
const fs = require('node:fs'), path = require('node:path'), os = require('node:os')
const [input, output, ...selected] = process.argv.slice(2)
const titles = {face:'01-面部美学分析报告',hair:'02-发型分析',makeup:'03-妆容分析指南',outfit:'04-个人穿搭风格分析'}
const pages = selected.length ? selected : Object.keys(titles)
const spec = JSON.parse(fs.readFileSync(input,'utf8'))
const file = name => path.resolve(path.dirname(input),name)
const modules = path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules')
const { chromium } = require(require.resolve('playwright-core',{paths:[__dirname,process.cwd(),modules]}))
const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const sizes = {face:{info:6,notes:6,scores:6,highlights:4,parts:[6,3],pros:4,tweaks:3,tips:[6,3]},
  hair:{names:15,details:[5,2]}, makeup:{tags:3,traits:3,focus:3,parts:[4,2],tips:5,looks:4},
  outfit:{names:11,ranks:11,tips:[4,2]}}
function validate(k) {
  if (!Object.hasOwn(titles,k)) throw Error('Unknown page '+k)
  const d=spec[k]
  for(const [key,shape] of Object.entries(sizes[k])){
    const [n,m]=[shape].flat(), a=d[key]
    if (!Array.isArray(a)||a.length!==n||m && a.some(row=>!Array.isArray(row)||row.length!==m)) throw Error(k+'.'+key+' expected '+shape)
    for (const v of a.flat()) {
      if (key==='scores' ? !Number.isFinite(v)||v<0||v>10 : typeof v!=='string'||!v.trim()) throw Error(k+'.'+key+' invalid value')
    }
  }
  if (k==='outfit'&&d.ranks.some(v=>!['推荐','普通','慎选','避免'].includes(v))) throw Error('Unknown outfit rank')
  for (const key of {face:[],hair:['shape','subtitle'],makeup:['footer'],outfit:['subtitle']}[k])
    if(!d[key]?.trim()) throw Error(k+' missing '+key)
  if (fs.existsSync(target(k))) throw Error('Already exists '+target(k))
}
const target=k=>path.resolve(output,titles[k]+'.png')
async function render(){
  pages.forEach(validate)
  fs.mkdirSync(output,{recursive:true})
  const browser=await chromium.launch({executablePath:fs.existsSync(chrome)?chrome:undefined})
  try {
    for(const k of pages) {
      const page=await browser.newPage({viewport:{width:800,height:1200},deviceScaleFactor:2})
      await page.route('**/*',route=>route.abort())
      await page.setContent('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><body></body></html>')
      await page.addStyleTag({path:path.join(__dirname,'report.css')})
      await page.addScriptTag({path:path.join(__dirname,'layout.js')})
      const sources={}
      for (const key of [k,...(k==='outfit'?[]:['portrait'])]){
        const raw=fs.readFileSync(file(spec.images[key]))
        sources[key]='data:image/'+(raw[0]===137?'png':raw[0]===255?'jpeg':'webp')+';base64,'+raw.toString('base64')
      }
      const date = new Date().toLocaleDateString('sv-SE')
      await page.evaluate(args=>draw(args),{k,d:spec[k],sources,date})
      await page.screenshot({path:target(k)})
      console.log(target(k))
      await page.close()
    }
  } finally { await browser.close() }
}
render().catch(e=>{console.error(e.message);process.exitCode=1})
