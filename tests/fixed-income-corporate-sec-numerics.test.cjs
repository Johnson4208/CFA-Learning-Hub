const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/fi-corporate-credit.js','curriculum/fi-securitization.js'])vm.runInContext(read(f),c);
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
const refs=[['fi16-q03',200-(90+120-60),50],['fi16-q07',540/180,3],['fi16-q08',(540-90)/180,2.5],['fi16-q09',150/30,5],['fi16-q10',120/540*100,22.2222222222],['fi16-q11',540/(540+360)*100,60],['fi16-q15',65+40*15/(15+85),71],['fi16-q16',71/80*100,88.75],['fi17-q04',90-2,88],['fi17-q09',12-1-4-2,5],['fi17-q10',Math.min(90,Math.max(15-10,0)),5]];
for(const[id,result,expected]of refs){near(result,expected);const q=qs.find(q=>q.id===id);assert.ok(q,id);const a=q.options[q.correct].split('|')[1].replaceAll(',','').replaceAll('−','-');near(Number(a.match(/[-+]?\d+(?:\.\d+)?/)[0]),expected,1e-5);}assert.equal(qs.filter(x=>x.type==='numerical').length,refs.length);
// Full ratio bridge and stress;cash classification and restricted-cash exclusion are explicit.
const sales=1000,EBIT=150,DA=30,interest=30,EBITDA=EBIT+DA,debt=540,usable=90,restricted=20,CFO=120,capex=60,equity=360;
near(EBITDA,180);near(EBIT/sales,.15);near(debt/EBITDA,3);near((debt-usable)/EBITDA,2.5);assert.notEqual((debt-usable-restricted)/EBITDA,2.5);near(EBIT/interest,5);near(EBITDA/interest,6);near(CFO-capex,60);near(debt/(debt+equity),.6);
near(debt/120,4.5);near((debt-usable)/120,3.75);near((120-30)/45,2);near(70-80,-10);near(80-(200-(usable+CFO-capex)),30);
// Fictional legal waterfall conserves assets and does not allocate collateral twice.
const collateral=70,priorCost=5,secured=80,net=collateral-priorCost,deficiency=secured-net,otherUnsecured=85,unencumbered=40,unsecuredPool=deficiency+otherUnsecured;
const deficiencyCash=unencumbered*deficiency/unsecuredPool,otherCash=unencumbered*otherUnsecured/unsecuredPool;
near(deficiency,15);near(deficiencyCash,6);near(otherCash,34);near(net+deficiencyCash,71);near(otherCash/85,.4);near(priorCost+net+deficiencyCash+otherCash,collateral+unencumbered);
// Traditional sale consideration and separately paid originator fee,not a derecognition conclusion.
near(90+10,100);near((90-2)+10+2,100);near(90-2,88);
// Period cash waterfall is separate from terminal principal-loss waterfall.
const receipts=12,fees=1,seniorInterest=4,juniorInterest=2,principal=receipts-fees-seniorInterest-juniorInterest;
near(principal,5);near(90-principal,85);near(fees+seniorInterest+juniorInterest+principal,receipts);
for(const L of [0,5,10,15,100]){const lj=Math.min(L,10),ls=Math.min(90,Math.max(L-10,0));near(lj+ls,L);near((10-lj)+(90-ls),100-L);}
near(5/90*100,5.5555555556);
for(const m of mods){for(const f of m.formulas){const html=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(html.startsWith('<math '));assert.ok(!html.includes('frac('));assert.ok(!/[\uD800-\uDFFF]/u.test(html));}assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));}
const inv=JSON.parse(read('curriculum/fixed-income-source-map-2027.json'));assert.equal(inv.modules.filter(x=>x.lesson).length,17);assert.equal(inv.modules.filter(x=>x.lesson).reduce((s,x)=>s+x.outcomeCount,0),43);assert.equal(inv.modules.filter(x=>!x.lesson).reduce((s,x)=>s+x.outcomeCount,0),8);
console.log('PASS11 numerical answers;ratio/cash stress,restricted cash,maturity bridge,asset-conserving deficiency waterfall,sale consideration and separate cash/loss allocations;17/19 inventory.');
