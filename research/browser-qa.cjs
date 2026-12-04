/* Real browser check for the full feature branch. Requires playwright + Chromium. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{
 try{const p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(p!==root&&!p.startsWith(root+path.sep)){res.writeHead(403);return res.end()}const f=p===root?path.join(root,'index.html'):p;if(!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(res)}catch(e){res.writeHead(404);res.end()}
});
async function main(){
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const browser=await chromium.launch({headless:true});try{
 for(const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:700}]){
  const page=await browser.newPage({viewport,deviceScaleFactor:1});const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  let releaseResearch;const pendingResearch=new Promise(resolve=>{releaseResearch=resolve});
  await page.route('**/research/data.js?*',async route=>{await pendingResearch;await route.continue()});
  await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
  await page.waitForFunction(()=>typeof window.switchTab==='function'&&typeof window.setLanguage==='function');
  await page.evaluate(()=>window.setLanguage('en'));
  const nav=page.locator(viewport.width<=650?'#m-tab-research':'#tab-btn-research');
  await nav.click({timeout:20000});
  const research=page.locator('#view-research');
  const opening=research.locator('.er-opening[role="status"]');
  try{
    await opening.waitFor({state:'visible',timeout:10000});
    assert.match(await opening.innerText(),/Opening research library/);
    const center=await opening.locator('.er-opening-inner').evaluate(el=>{const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,w:innerWidth,h:innerHeight}});
    assert.ok(Math.abs(center.x-center.w/2)<=12,'opening horizontally centered');
    assert.ok(Math.abs(center.y-center.h/2)<=100,'opening vertically centered');
    assert.equal(await opening.locator('.er-opening-track').count(),1);
  }finally{releaseResearch()}
  await research.locator('.er-browse').waitFor({state:'visible',timeout:30000});
  assert.equal(await opening.count(),0,'loading screen removed when research is ready');
  assert.equal(await research.locator('.er-hero').count(),0,'no Research banner');
  assert.equal(await research.locator('h1').textContent(),'Economic Research');
  const search=research.locator('.er-sidebar .er-search');
  assert.equal(await research.locator('.er-search').count(),1);
  assert.equal(await research.locator('.er-filter').count(),0);
  assert.equal(await research.locator('.er-side-stack').count(),0);
  assert.equal(await research.locator('.er-sidebar [data-mode="compare"]').count(),1);
  assert.equal(await research.locator('[data-quiz]').count(),0);
  assert.equal(await research.locator('.er-category-list button[data-cat]').count(),13);
  assert.equal(await research.locator('.er-browse').count(),1);
  assert.equal(await research.locator('[data-save]').count(),0);
  assert.equal(await research.locator('.er-browse-grid .er-result').count(),196,'all topics before search interaction');
  if(viewport.width>=1200){
    const centered=await research.evaluate(el=>{const r=el.getBoundingClientRect(),m=el.closest('main').getBoundingClientRect();return {width:m.width,left:r.left,right:innerWidth-r.right,columns:getComputedStyle(el.querySelector('.er-browse-grid')).gridTemplateColumns.split(/\s+/).length}});
    assert.ok(centered.width<=1241,'centered max width '+centered.width);
    assert.ok(Math.abs(centered.left-centered.right)<=3,'symmetric workspace margins');
    assert.equal(centered.columns,3,'three desktop theory columns');
    const scrollbars=await research.locator('.er-category-list,.er-results-list,.er-content').evaluateAll(els=>els.map(el=>({width:getComputedStyle(el,'::-webkit-scrollbar').width,button:getComputedStyle(el,'::-webkit-scrollbar-button').display,track:getComputedStyle(el,'::-webkit-scrollbar-track').backgroundColor,overflow:getComputedStyle(el).overflowY})));
    assert.equal(scrollbars.length,2);
    const grid=await research.locator('.er-grid').evaluate(el=>({columns:getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length,remaining:el.getBoundingClientRect().right-el.querySelector('.er-content').getBoundingClientRect().right}));
    assert.equal(grid.columns,2,'two-column workspace');assert.ok(Math.abs(grid.remaining)<=2,'reading region fills former tools rail');
    for(const bar of scrollbars){assert.equal(bar.width,'6px');assert.equal(bar.button,'none');assert.equal(bar.track,'rgba(0, 0, 0, 0)');assert.ok(['auto','scroll'].includes(bar.overflow))}
  }
  if(viewport.width<=650){assert.equal(await research.locator('.er-browse-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(/\s+/).length),1,'one mobile theory column');}
  const chooseCategory=async id=>{const target=research.locator('.er-category-list [data-cat="'+id+'"]');if(!await target.isVisible())await research.locator('[data-toggle-categories]').click();await target.click()};
  await search.focus();
  assert.equal(await research.locator('.er-browse-grid .er-result').count(),196,'focus does not change results');
  await chooseCategory('micro');
  assert.equal(await research.locator('.er-browse-grid .er-result').count(),23);
  await chooseCategory('all');
  assert.equal(await research.locator('.er-browse-grid .er-result').count(),196);
  await search.fill('ly thuyet trien vong');
  assert.equal(await research.locator('[data-save]').count(),0);
  await research.locator('.er-result[data-topic="prospect"]').click();
  const modal=research.locator('.er-theory-modal[open]');
  await modal.waitFor({state:'visible'});
  const closeTheory=async()=>{await modal.locator('[data-back-browse]').click();await research.locator('.er-theory-modal').waitFor({state:'detached'});};
  await modal.locator('.er-paper-tabs [data-tab="source"]').click();
  const portrait=modal.locator('[data-portrait="kahneman"] img');
  await portrait.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>{const im=document.querySelector('#view-research [data-portrait="kahneman"] img');return im?.complete&&im.naturalWidth>0});
  assert.equal(await portrait.getAttribute('src'),'research/portraits/kahneman.jpg');
  assert.equal(await portrait.getAttribute('alt'),'Daniel Kahneman');
  assert.ok(await research.locator('[data-portrait="kahneman"] a[href*="creativecommons.org"]').count());
  await research.locator('[data-save="prospect"]').click();
  assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('cfa_research_saved_v1')).includes('prospect')));
  await closeTheory();
  await search.fill('');
  await chooseCategory('saved');
  assert.equal(await research.locator('[data-save]').count(),0);
  await research.locator('.er-result[data-topic="prospect"]').click();
  await research.locator('[data-save="prospect"]').click();
  assert.equal(await modal.locator('[data-save="prospect"]').getAttribute('aria-pressed'),'false','unsave remains in reading modal');
  await closeTheory();
  await research.locator('.er-browse-grid .er-result').waitFor({state:'detached'});
  assert.equal(await research.locator('.er-browse-grid .er-result').count(),0,'empty saved list after closing');
  await chooseCategory('all');
  await search.fill('monopoly');
  assert.ok(await research.locator('.er-browse-grid .er-result').count()<196);
  await search.fill('');
  assert.equal(await research.locator('.er-browse-grid .er-result').count(),196,'clearing search restores all');
  await search.fill('monopoly');
  await research.locator('.er-result[data-topic="monopoly"]').click();
  assert.equal(await modal.locator('.er-paper-body').evaluate(el=>el.scrollTop),0,'selected topic starts at top');
  await research.locator('[data-tab="model"]').click();
  const initial=await research.locator('[data-macro-result]').innerText();
  await research.locator('[data-macro="marginalCost"]').fill('30');
  assert.notEqual(await research.locator('[data-macro-result]').innerText(),initial);
  await research.locator('[data-macro-reset]').click();
  assert.equal(await research.locator('[data-macro-result]').innerText(),initial);
  await modal.locator('.er-paper-tabs [data-tab="related"]').click();
  await modal.locator('.er-related-item[data-topic="cournot"]').click();
  assert.equal(await modal.locator('[data-save="cournot"]').count(),1,'related topic stays in modal');
  assert.equal(await modal.locator('.er-paper-tabs [data-tab="overview"]').getAttribute('aria-pressed'),'true');
  await page.keyboard.press('Escape');
  await research.locator('.er-theory-modal').waitFor({state:'detached'});
  await page.evaluate(()=>window.setLanguage('vi'));
  await research.locator('.er-browse').waitFor({state:'visible'});
  assert.match(await research.locator('h1').textContent(),/Nghiên cứu kinh tế/);
  await search.fill('');
  await chooseCategory('nobel');
  assert.match(await research.innerText(),/2026/);
  const year=research.locator('[data-prize-year]');
  await year.selectOption('2022');assert.equal(await research.locator('.er-award').count(),1);
  assert.match(await research.locator('.er-award').innerText(),/2022/);
  await year.selectOption('all');assert.equal(await research.locator('.er-award').count(),58);
  if(viewport.width>=1200){
    const before=await research.locator('.er-sidebar').boundingBox();
    await research.locator('.er-content').evaluate(el=>el.scrollTop=el.scrollHeight);
    const after=await research.locator('.er-sidebar').boundingBox();
    assert.ok(Math.abs(before.y-after.y)<=1,'category rail moved while reading Nobel');
    assert.ok(await research.locator('.er-content').evaluate(el=>el.scrollTop>0),'reading area must scroll independently');
    assert.equal(await page.evaluate(()=>window.scrollY),0);
    const count=await research.locator('.er-category-count').evaluateAll(els=>els.every(el=>getComputedStyle(el).whiteSpace==='nowrap'));
    assert.ok(count,'category counts must stay on one line');
  }
  await year.selectOption('1998');
  await research.locator('.er-nobel-open[data-nobel-open="1998"]').click();
  const nobelModal=research.locator('.er-nobel-modal[open]');
  await nobelModal.waitFor({state:'visible'});
  await nobelModal.locator('[data-nobel-tab="sources"]').click();
  assert.ok((await nobelModal.innerText()).includes('Amartya Sen'));
  await nobelModal.locator('[data-nobel-close]').click();
  await research.locator('.er-nobel-modal').waitFor({state:'detached'});
  await chooseCategory('all');
  for(const [id,topic] of [['sen','capability-approach'],['stiglitz','credit-rationing']]){await research.locator('.er-result[data-topic="'+topic+'"]').click();await modal.locator('.er-paper-tabs [data-tab="source"]').click();const im=modal.locator('[data-portrait="'+id+'"] img');await im.scrollIntoViewIfNeeded();await page.waitForFunction(id=>{const im=document.querySelector('#view-research .er-theory-modal[open] [data-portrait="'+id+'"] img');return im?.complete&&im.naturalWidth>0},id);assert.ok(await modal.locator('[data-portrait="'+id+'"] a[href*="creativecommons.org"]').count());await closeTheory();}
  // Final audit: test the new case and method interactions on each viewport.
  for(const language of ['en','vi']){
   await page.evaluate(l=>window.setLanguage(l),language);
   await research.locator('.er-browse').waitFor({state:'visible'});
   await chooseCategory('all');
   await search.fill('');
   await research.locator('.er-result[data-topic="minimum-wage"]').click();
   await modal.locator('.er-paper-tabs [data-tab="application"]').click();
   const real=modal.locator('[data-real-case="nj-wage"]');
   await real.waitFor({state:'visible'});
   assert.match(await real.innerText(),language==='en'?/New Jersey minimum wage/:/Lương tối thiểu New Jersey/);
   assert.equal(await real.locator('details').getAttribute('open'),null);
   await real.locator('summary').click();
   assert.ok(await real.locator('details').evaluate(el=>el.open));
   assert.match(await real.locator('details').innerText(),language==='en'?/No\. It estimates a policy effect/:/Không\. Nó ước lượng tác động/);
   assert.equal(await real.locator('a[href="https://www.nber.org/papers/w4509"]').count(),1);
   await real.locator('[data-topic="difference-in-differences"]').click();
   assert.equal(await modal.locator('[data-save="difference-in-differences"]').count(),1);
   await modal.locator('.er-paper-tabs [data-tab="evidence"]').click();
   assert.match(await modal.innerText(),language==='en'?/Research protocol:/:/Quy trình nghiên cứu:/);
   await closeTheory();
   await research.locator('.er-result[data-topic="solow"]').click();
   await modal.locator('.er-paper-tabs [data-tab="related"]').click();
   const contrast=modal.locator('[data-cross-theory="solow:endogenous-growth"]');
   await contrast.waitFor({state:'visible'});
   await contrast.locator('[data-topic="endogenous-growth"]').click();
   assert.equal(await modal.locator('[data-save="endogenous-growth"]').count(),1);
   await closeTheory();
  }
  await research.locator('[data-mode="compare"]').click();
  assert.equal(await research.locator('select[data-compare]').count(),2);
  await research.locator('select[data-compare="compareA"]').selectOption('solow');
  assert.equal(await research.locator('select[data-compare="compareA"]').inputValue(),'solow');
  await research.locator('select[data-compare="compareB"]').selectOption('endogenous-growth');
  assert.equal(await research.locator('[data-cross-theory="solow:endogenous-growth"]').count(),1);
  await research.locator('select[data-compare="compareB"]').selectOption('solow');
  assert.equal(await research.locator('[data-cross-theory]').count(),0);
  const overflow=await research.evaluate(el=>Math.max(0,el.scrollWidth-el.clientWidth));
  assert.ok(overflow<=2,'Research horizontal overflow '+overflow+' at '+viewport.width);
  await chooseCategory('all');
  await search.fill('prospect theory');
  await research.locator('.er-result[data-topic="prospect"]').click();
  assert.equal(await research.locator('[data-quiz]').getAttribute('data-case-target'),'northriver-vytaleaf');
  await closeTheory();
  assert.equal(await research.locator('[data-save]').count(),0);
  await research.locator('.er-result[data-topic="prospect"]').click();
  await research.locator('[data-quiz]').click();
  await page.locator('#view-quiz .dl2-library-head').waitFor({state:'visible',timeout:20000});
  assert.equal(await page.evaluate(()=>document.activeElement?.dataset?.case),'northriver-vytaleaf','related case should receive focus, not auto-start');
  assert.equal(await page.locator('#view-quiz .dl2-active').count(),0,'must open lobby, not active session');
  await nav.click();
  await research.locator('.er-browse').waitFor({state:'visible'});
  assert.equal(await research.locator('[data-save]').count(),0,'return to Research chooser');
  assert.equal(await research.locator('.er-browse-grid .er-result').count(),196,'all topics on reentry');
  assert.deepEqual(errors,[],'browser page errors at '+viewport.width);
  console.log('PASS real Chromium '+viewport.width+' × '+viewport.height);
  await page.close();
 }
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
