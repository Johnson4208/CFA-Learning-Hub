/* Run: npm install --no-save --no-package-lock playwright@1.56.1 && npx playwright install chromium && node tests/navigation-fit.browser.cjs */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png'};
const server=http.createServer((req,res)=>{try{const p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname)),f=p===root?path.join(root,'index.html'):p;if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)}catch(e){res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true});try{
for(const width of [1440,1024,390]){
 const page=await browser.newPage({viewport:{width,height:900}});
 await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForFunction(()=>!!window.CFA_DECISION_LAB_V2);
 await page.evaluate(()=>{const h=document.querySelector('#view-quiz');h.classList.remove('hidden');const host=document.createElement('div');h.replaceChildren(host);window.CFA_DECISION_LAB_V2.render(host)});
 const cases=await page.locator('[data-case]').count();assert.ok(cases>0);
 for(let i=0;i<cases;i++){
 await page.locator('[data-case]').nth(i).click();
 await page.locator('.dl2-immersive').waitFor({state:'visible'});
 assert.equal(await page.locator('.dl2-wide-card').count(),3);
 await page.locator('[data-start]').waitFor({state:'visible'});
 await page.locator('[data-back]').click();
 }
 console.log('PASS '+width+'px: '+cases+' case briefs');await page.close();
}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
