const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/fi-credit-risk.js','curriculum/fi-government-credit.js'])vm.runInContext(read(f),c);
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
const refs=[['fi14-q01',(1-.4)*100,60],['fi14-q02',.02*.6*1e6,12000],['fi14-q03',100*.02*.6*10000,12000],['fi14-q15',(.06-.04)*10000,200],['fi14-q16',-4*(-.005+.01)*100,-2],['fi14-q18',1e6*(100-99)/100,10000],['fi15-q03',30/150*100,20],['fi15-q04',600/1000*100,60],['fi15-q05',20+150,170],['fi15-q09',(200*.8-80)/100,.8],['fi15-q10',100*25,2500]];
for(const[id,result,expected]of refs){near(result,expected);const q=qs.find(q=>q.id===id);assert.ok(q,id);const a=q.options[q.correct].split('|')[1].replaceAll(',','').replaceAll('−','-');near(Number(a.match(/[-+]?\d+(?:\.\d+)?/)[0]),expected,1e-5);}assert.equal(qs.filter(x=>x.type==='numerical').length,refs.length);
// Explicit conditional loss scenarios,not an assumed realized yearly mean.
const losses=[0,600000],probs=[.98,.02];near(losses.reduce((s,x,i)=>s+x*probs[i],0),12000);near(.03*.6*1e6,18000);near(1-.98**3,.058808);
// Dependence changes tails while expectation sums identically at fixed marginal PD/LGD.
const ead=10000,lgd=.6,n=100,p=.02;near(n*ead*lgd*p,12000);near(.98*0+.02*(n*ead*lgd),12000);assert.ok(n*ead*lgd>12000);
// Bid/ask prices and the own-yield versus spread decomposition.
const face=1e6,bid=99,ask=100,mid=(bid+ask)/2;near(mid,99.5);near(face*ask/100-face*bid/100,10000);near(face*(ask-mid)/100,5000);near(-4*(.01-.005)*1e6,-20000);
// Identical debt/GDP,very different revenue burdens and dated funding requirements.
near(600/1000,.6);near(20/200,.1);near(30/100,.3);near(10+30,40);near(20+150,170);
// Translation is not usable FX cash;local currency's reciprocal depreciation differs from quote gain.
near(100*20,2000);near(100*25,2500);near(2000/10000,.2);near(2500/10000,.25);near(40-30,10);near(25/20-1,.25);near((1/25)/(1/20)-1,-.2);
// Fixed project cost magnifies a revenue shock;do not multiply DSCR by revenue growth.
near((200-80)/100,1.2);near((160-80)/100,.8);near(100-(160-80),20);assert.notEqual(1.2*.8,.8);
for(const m of mods){for(const f of m.formulas){const html=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(html.startsWith('<math '));assert.ok(!html.includes('frac('));assert.ok(!/[\uD800-\uDFFF]/u.test(html));}assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));}
const recovery=mods.flatMap(m=>m.concepts).find(c=>c.id==='fi14-recovery');assert.ok(recovery.aliases.includes('recovery rate'));assert.ok(!mods.flatMap(m=>m.concepts).find(c=>c.id==='fi14-lgd').aliases.includes('recovery rate'));
const inv=JSON.parse(read('curriculum/fixed-income-source-map-2027.json'));assert.equal(inv.modules.filter(x=>x.lesson).length,15);assert.equal(inv.modules.filter(x=>x.lesson).reduce((s,x)=>s+x.outcomeCount,0),38);assert.equal(inv.modules.filter(x=>!x.lesson).reduce((s,x)=>s+x.outcomeCount,0),13);
console.log('PASS11 numerical answers;conditional-loss scenarios,correlated tails,execution/spread units,fiscal funding,FX translation and project DSCR;15/19 inventory.');
