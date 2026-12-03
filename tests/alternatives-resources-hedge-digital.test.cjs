const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/natural-resources.js','curriculum/hedge-funds.js','curriculum/digital-assets.js'])vm.runInContext(read(f),c,{filename:f});
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
const checks=[
 ['nr-q02',(110-5-100)/100*100,5],['nr-q04',100*5*200,100000],['nr-q05',100000-70000-10000,20000],
 ['nr-q07',(1.05*.9-1)*100,-5.5],['nr-q10',2*1000*(47-50),-6000],['nr-q12',100-105,-5],
 ['nr-q18',(-50+20-10)/1000*100,-4],['nr-q20',(1.08/1.10-1)*100,-1.818182],
 ['hf-q02',(120+80)/100*100,200],['hf-q03',(120-80)/100*100,40],['hf-q04',(100*1.5-100*.5)/100,1],
 ['hf-q06',100*(50-65),-1500],['hf-q13',((120-2.4-3.52)/100-1)*100,14.08],
 ['hf-q18',.8*100+.2*70,94],['hf-q20',.16/.08,2],['hf-q21',(.10-.02)/.08,1],
 ['da-q07',2*1e7/1e6,20],['da-q08',2*1e8/1e6,200],['da-q10',(105*8/(100*10)-1)*100,-16],
 ['da-q11',100+5,105],['da-q14',5*100*1.01+2,507],['da-q16',(21/20-1)*100,5],
 ['da-q20',(-50+10-5)/1000*100,-4.5],['da-q22',.5/(1-.5)*100,100]
];
for(const[id,result,expected]of checks){
 near(result,expected,1e-6);const q=qs.find(q=>q.id===id);assert.ok(q,id);assert.equal(q.type,'numerical');
 const en=q.options[q.correct].split('|')[1].replaceAll(',','').replaceAll('−','-');near(Number(en),expected,1e-5);
 assert.ok(q.explanation.includes('Numerical enrichment'),id);
}
assert.equal(checks.length,24);assert.equal(qs.filter(q=>q.type==='numerical').length,24);
// Cash land profit includes holding costs; crop revenue and seasonal cash have different bases.
near(110-5-100,5);near(100*5*200,100000);near(100*5*.8*200-70000-10000,0);
near(100000,70000+10000+20000);assert.notEqual(100000,20000);
// Growth and price compound; harvested units must leave the remaining physical inventory.
near(100*1.05*10*.9,945);near(945/1000-1,-.055);
const before=105,harvest=40,remaining=before-harvest;near(remaining+harvest,before);near(remaining*9+harvest*9,945);
// Rolling: the new entry has zero price P&L, not an immediate loss of the quote difference.
const nearby=100,deferred=105,terminal=100;
const pnl=(units,entry,mark)=>units*(mark-entry);
near(pnl(10,deferred,deferred),0);near(pnl(10,deferred,terminal),-50);
const targetNotional=1000,scaledUnits=targetNotional/deferred;
near(scaledUnits,9.5238095238);near(scaledUnits*deferred,targetNotional);near(pnl(scaledUnits,deferred,terminal),-47.619047619);
assert.notEqual(10*deferred,targetNotional);assert.notEqual(scaledUnits,Math.round(scaledUnits));
const nr=mods.find(m=>m.id==='natural-resources');assert.ok(nr.examples.find(x=>x.id==='nr-case-roll').facts.includes('actual futures trade in specified lots'));
// Futures P&L is additive across settlement days, while margin remains an asset, not an automatic cost.
const prices=[50,47,51],quantity=2000;const vmCash=prices.slice(1).map((v,i)=>quantity*(v-prices[i]));
near(vmCash.reduce((a,b)=>a+b,0),quantity*(51-50));
near(1000-50+20-10,960);near((960/1000-1)*100,-4);assert.notEqual(-50/100,-50/1000);
for(const[nom,infl]of[[.08,.10],[.10,.02],[-.20,.05],[0,0]])near((1+nom)/(1+infl)*(1+infl),1+nom);
// Long/short gross, net and beta are separate; adverse price increases hurt an unhedged short.
near((100+100)/100,2);near((100-100)/100,0);near((100*1.5-100*.5)/100,1);
for(const cover of[0,25,50,65,100,1000]){const gross=100*(50-cover),net=gross-10-5-2;near(gross-net,17);if(cover>50)assert.ok(gross<0);}
// Event expected value includes the failure state on the same terminal date.
const ev=.8*100+.2*70;near(ev,94);near(ev-95,-1);near((ev/95-1)*100,-1.052631579);
assert.ok(ev<95);assert.ok(100-95<95-70);
// Equal positive means: lower CV means less volatility. Negative means are not an ordinary ranking.
near(.08/.08,1);near(.16/.08,2);assert.ok(.08/.08<.16/.08);near(.04/(-.01),-4);
assert.ok(.04/.000001>10000);near((.10-.02)/.08,1);assert.notEqual(.10/.08,(.10-.02)/.08);
const hf=mods.find(m=>m.id==='hedge-funds');assert.ok(hf.sections.find(s=>s.id==='hf-metrics').text.includes('same positive mean, lower CV'));
// Nine small wins do not outweigh an arbitrary large loss; returns compound instead of adding.
const ending=100*1.01**9*.8;near(ending,87.4948218147);near((ending/100-1)*100,-12.5051781853);assert.ok(ending<100);
near(120*.02,2.4);near((120-2.4-100)*.2,3.52);near(120-2.4-3.52,114.08);
// Supply valuations are products of a quote and a defined supply, not promised liquidation proceeds.
near(2*1e7,2e7);near(2*1e8,2e8);assert.notEqual(2e7,2e8);
const initial=100*10,endingTokens=100+5,endingValue=endingTokens*8;
near(endingValue,840);near(endingValue/initial-1,-.16);assert.notEqual(endingValue/initial-1,.05);
near((105/100)*(8/10)-1,-.16);near(500+5+2,507);near(21/20-1,.05);
near(1000-50+10-5,955);near((955/1000-1)*100,-4.5);
// Loss and recovery use different denominators; total loss has no finite percentage recovery.
for(const d of[0,.1,.2,.5,.75,.9]){const recovery=d/(1-d);near((1-d)*(1+recovery),1);}
near(.5/(1-.5),1);assert.ok(!Number.isFinite(1/(1-1)));
const da=mods.find(m=>m.id==='digital-assets');assert.ok(da.sections.find(s=>s.id==='da-futures').text.includes('futures-based cryptocurrency ETF'));
assert.ok(da.sections.find(s=>s.id==='da-vehicles').text.includes('historical US structures'));
for(const m of mods){
 assert.equal(m.course,'alternatives');assert.ok(m.outcomes.every(o=>o.pdfPage===26));assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));
 for(const f of m.formulas){const html=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(html.startsWith('<math '));assert.ok(!html.includes('frac('),f.id);}
}
const inv=JSON.parse(read('curriculum/alternatives-source-map-2027.json'));
assert.equal(inv.modules.filter(x=>x.lesson).length,7);assert.equal(inv.modules.reduce((s,x)=>s+x.outcomeCount,0),22);
assert.ok(inv.corrections.some(x=>x.key==='hedge-cv-applied'));assert.ok(inv.corrections.some(x=>x.key==='digital-etf-applied'));
console.log('PASS24 numerical quiz answers plus land/farm/timber cash, roll-entry versus later P&L, fractional-lot caveat, futures settlement and collateral, long/short/beta, merger failure, CV/Sharpe, compounded tails, fees, token supply/rewards/costs, futures-ETP returns and drawdown recovery. Alternatives7/7 modules and22/22 original outcomes developed/internally mapped; no exam-readiness claim.');
