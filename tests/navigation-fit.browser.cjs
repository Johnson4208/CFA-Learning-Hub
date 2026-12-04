/* Run: npm install --no-save --no-package-lock playwright@1.56.1 && npx playwright install chromium && node tests/navigation-fit.browser.cjs */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png'};
const server=http.createServer((req,res)=>{try{const p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname)),f=p===root?path.join(root,'index.html'):p;if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)}catch(e){res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true});try{
for(const width of [1920,1792,1600,1440,1400,1399,1280,1200,1024,768,390,320]){
 const page=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1,hasTouch:width<768,isMobile:width<768});
 await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForFunction(()=>typeof window.setLanguage==='function'&&typeof window.switchTab==='function');
 for(const lang of ['en','vi']){
  await page.evaluate(l=>window.setLanguage(l),lang);
  for(const tab of ['library','research']){
   const nav=page.locator(width>=1400?'#tab-btn-'+tab:'#m-tab-'+tab);
   await nav.click();
   if(tab==='research')await page.locator('#view-research .er-hero').waitFor({state:'visible'});
   const result=await page.evaluate(()=>{
    const desk=document.querySelector('.cfa-desktop-nav'),mob=document.querySelector('body>.cfa-mobile-nav'),visible=el=>el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden',n=visible(desk)?desk:mob;
    const rect=el=>el.getBoundingClientRect(),bs=[...n.querySelectorAll('button')],search=document.querySelector('.cfa-header-search'),right=document.querySelector('.cfa-header-row>div:last-child'),row=document.querySelector('.cfa-header-row');
    const overlap=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1;
    const bounds=rect(n),r=rect(row);
    return {count:bs.filter(visible).length,overlap:visible(desk)&&overlap(rect(desk),rect(right)),searchOverlap:visible(search)&&bs.some(b=>overlap(rect(b),rect(search))),outside:bs.some(b=>rect(b).left<-1||rect(b).right>innerWidth+1),pairOverlap:bs.some((b,i)=>bs.slice(i+1).some(c=>overlap(rect(b),rect(c)))),rowOverflow:r.right>innerWidth+1||r.left<-1,scroll:n.scrollWidth-n.clientWidth,desktop:visible(desk),labelGap:Math.min(...bs.slice(1).map((b,i)=>rect(b.querySelector('span[data-i18n]')||b).left-rect(bs[i].querySelector('span[data-i18n]')||bs[i]).right)),outerMargin:Math.min(r.left,innerWidth-r.right),rows:new Set(bs.map(b=>Math.round(rect(b).top))).size};
   });
   assert.equal(result.count,7,JSON.stringify({width,lang,tab,result}));assert.ok(!result.overlap&&!result.searchOverlap&&!result.outside&&!result.pairOverlap&&!result.rowOverflow,JSON.stringify({width,lang,tab,result}));assert.equal(result.rows,1,JSON.stringify({width,lang,tab,result}));if(width>=1400){assert.ok(result.desktop);assert.ok(result.labelGap>=26,JSON.stringify({width,lang,tab,result}));assert.ok(result.outerMargin>=23,JSON.stringify({width,lang,tab,result}));assert.ok(result.scroll<=1,JSON.stringify({width,lang,tab,result}));const search=page.locator('#global-search-input');await search.focus();const collision=await page.evaluate(()=>{const a=document.querySelector('#tab-btn-research').getBoundingClientRect(),b=document.querySelector('.cfa-header-search').getBoundingClientRect();return a.right>b.left+1});assert.equal(collision,false,'focus overlap');await search.blur()}
  }
 }
 console.log('PASS navigation '+width+'px, VI/EN, Library/Research, focus');await page.close();
}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
