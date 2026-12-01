const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/fi-rate-risk-return.js','curriculum/fi-yield-duration.js'])vm.runInContext(read(f),c);
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`),pv=(cf,y)=>cf.reduce((s,x,i)=>s+x/(1+y)**(i+1),0),mac=(cf,y,m=1)=>cf.reduce((s,x,i)=>s+(i+1)/m*x/(1+y)**(i+1),0)/pv(cf,y);
const cf=[5,5,105],D=mac(cf,.05),Md=D/1.05,W=5*1.06**2+5*1.06+105;
const refs=[['fi11-q13',(100.027237584-99.972772622)/(.0002*100),2.7232481],['fi10-q01',5+pv([5,105],.06),103.1666073336],['fi10-q02',W,115.918],['fi10-q03',((W/100)**(1/3)-1)*100,5.0469933260],['fi10-q06',pv([5,105],.06),98.1666073336],['fi10-q13',D,2.8594104308],['fi10-q14',4,4],['fi10-q15',3.828611/2,1.9143055],['fi11-q01',5.2/(1+.08/2),5],['fi11-q02',-5*.01*100,-5],['fi11-q03',5*2e6,1e7],['fi11-q04',5*2e6*.0001,1000],['fi11-q05',4/1.05,3.8095238095],['fi11-q06',-5*2e6*.0001,-1000]];
for(const[id,result,expected]of refs){near(result,expected);const q=qs.find(x=>x.id===id);assert.ok(q,id);let a=q.options[q.correct].split('|')[1].replaceAll(',','').replaceAll('−','-');near(Number(a.match(/[-+]?\d+(?:\.\d+)?/)[0]),expected,1e-5);}
assert.equal(qs.filter(q=>q.type==='numerical').length,refs.length);
near(pv(cf,.05),100);near(Md,2.72324802937);near(100*(1-Md*.01),97.2767519706);near(pv(cf,.06),97.3269880505);
const h=.0001;near((pv(cf,.05-h)-pv(cf,.05+h))/(2*h*100),Md,1e-6);
near(mac([3,3,3,103],.03,2),1.91430567745);near(mac([0,0,0,100],.05),4);
const weights=cf.map((x,i)=>x/1.05**(i+1)/100);near(weights.reduce((s,x)=>s+x),1);
// Explicit horizon entitlement: coupon at H enters once; no reinvestment period for it.
near(5+pv([5,105],.04),106.8860946746);near(5*1.04**2+5*1.04+105,115.608);near((115.608/100)**(1/3)-1,.0495326718536);
// Local horizon immunity derives from all flows accrued/discounted to one horizon at a common rate.
const wealth=(y,H)=>cf.reduce((s,x,i)=>s+x*(1+y)**(H-i-1),0),eps=1e-6;
near((wealth(.05+eps,D)-wealth(.05-eps,D))/(2*eps),0,1e-6);
assert.ok(wealth(.06,1)<wealth(.04,1));assert.ok(wealth(.06,3)>wealth(.04,3));
// Deep-discount maturity exception and positive-CF coupon/yield comparisons.
const schedule=(n,C)=>Array.from({length:n},(_,i)=>C+(i===n-1?100:0));near(mac(schedule(30,1),.1),17.0492856404,1e-6);near(mac(schedule(50,1),.1),13.6900679562,1e-6);assert.ok(mac(schedule(50,1),.1)<mac(schedule(30,1),.1));assert.ok(mac(schedule(3,2),.05)>mac(schedule(3,8),.05));assert.ok(mac(cf,.06)<mac(cf,.04));
for(const m of mods){for(const f of m.formulas){const html=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(html.startsWith('<math '));assert.ok(!html.includes('frac('));assert.ok(!/[\uD800-\uDFFF]/u.test(html));}assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));}
const inv=JSON.parse(read('curriculum/fixed-income-source-map-2027.json'));assert.equal(inv.modules.filter(x=>x.lesson).length,13);assert.equal(inv.modules.filter(x=>x.lesson).reduce((s,x)=>s+x.outcomeCount,0),34);assert.equal(inv.modules.filter(x=>!x.lesson).reduce((s,x)=>s+x.outcomeCount,0),17);
console.log('PASS14 numerical questions; horizon wealth/entitlement/local immunity, frequency conversion, finite difference, DV01 scaling and maturity exception;13/19 inventory.');
