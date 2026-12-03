const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
const files=['derivative-market-features','forward-contingent-instruments','derivative-benefits-uses'];for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js',...files.map(x=>'curriculum/'+x+'.js')])vm.runInContext(read(f),c);
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
const refs=[['d01-q03',2*1000*80,160000],['d01-q04',100*(54-50),400],['d01-q13',2*1000*(77-80),-6000],['d01-q14',12000-(12000-6000),6000],['d01-q15',2*1000*((77-80)+(82-77)),4000],['d02-q03',1e6*.5*(.06-.04),10000],['d02-q05',5e6*(1-.4),3e6],['d02-q09',Math.max(115-100,0),15],['d02-q10',Math.max(115-100,0)-8,7],['d02-q11',-Math.max(115-100,0),-15],['d02-q12',8-Math.max(115-100,0),-7],['d02-q13',Math.max(100-80,0),20],['d02-q14',Math.max(100-80,0)-6,14],['d02-q15',-Math.max(100-80,0),-20],['d02-q16',6-Math.max(100-80,0),-14],['d02-q17',Math.max(105-100,0)-8,-3],['d02-q18',Math.max(100-98,0)-6,-4],['d02-q19',15-8*1.05,6.6],['d02-q20',2*100*(15-8),1400],['d02-q21',100+8,108],['d02-q22',100-6,94],['d03-q03',76-75,1],['d03-q04',10000*76-10000*(75-80),810000],['d03-q08',70+Math.max(95-70,0)-100-3,-8],['d03-q09',70-100+4-Math.max(70-110,0),-26],['d03-q11',1e5*27000+1e5*(26000-27000),26e8],['d03-q12',1e7*(.06+.015)-1e7*(.06-.04),550000],['d03-q13',2e6/(4000*50),10],['d03-q15',1e5-8e4,20000]];
for(const[id,result,expected]of refs){near(result,expected,1e-6);const q=qs.find(q=>q.id===id);assert.ok(q,id);const a=q.options[q.correct].split('|')[1].replaceAll(',','').replaceAll('−','-');near(Number(a.match(/[-+]?\d+(?:\.\d+)?/)[0]),expected,1e-6);}assert.equal(qs.filter(x=>x.type==='numerical').length,refs.length);
// Margin is collateral,not an expense;reconcile actual deposits and closing balance.
let balance=12000,deposits=12000;const vm1=2*1000*(77-80);balance+=vm1;near(balance,6000);const topup=12000-balance;deposits+=topup;balance+=topup;balance+=2*1000*(82-77);near(balance,22000);near(deposits,18000);near(balance-deposits,4000);
// Cash/physical forward descriptions produce the same economic payoff without double counting.
near(100*54-100*50,400);near(100*54-400,5000);
// All vanilla stock-option boundaries and signed positions,including ATM and zero stock.
for(const S of [0,70,80,94,95,98,100,105,108,110,115,120,1000]){const lc=Math.max(S-100,0),lp=Math.max(100-S,0);near(lc-lp,S-100);near((lc-8)+(8-lc),0);near((lp-6)+(6-lp),0);assert.ok(lc>=0&&lp>=0);assert.ok(lc-8>=-8&&lp-6>=-6);assert.ok(6-lp>=-94);}
near(15/1.05-8,6.2857142857);near((15/1.05-8)*1.05,6.6);near(-15+8*1.05,-6.6);
// Same settlement-cash assumptions:CDS cash+retained marked bond,not par+retained bond.
near(5e6*.4+5e6*(1-.4),5e6);near(1e6*.5*(.02-.04),-10000);
// Matched FX hedge conservation at both spot scenarios;option flexibility has premium cost.
for(const spot of [25000,26000,27000]){near(1e5*spot+1e5*(26000-spot),26e8);near(1e5*spot-1e5*(spot-26000),26e8);const call=Math.max(spot-26000,0)*1e5,cost=1e5*spot-call+300*1e5;near(cost,1e5*Math.min(spot,26000)+3e7);}
near(1e5*27000-1e5*1000+3e7,263e7);near(1e5*25000+3e7,253e7);
// Define basis S−F:both matched long-input cost and short-output proceeds are Q(F0+bT).
for(const[S,F]of [[76,75],[85,86],[80,80]]){const b=S-F;near(10000*S-10000*(F-80),10000*(80+b));near(10000*S+10000*(80-F),10000*(80+b));}
// Matched floating debt+swap leaves K+s,but the credit spread persists.
for(const L of [.02,.04,.06])near(1e7*(L+.015)-1e7*(L-.04),550000,1e-6);
// Portfolio strategies have conditional expiry bounds,not interim-price or no-loss guarantees.
for(const S of [0,70,95,100,110,120,1000]){const protect=S+Math.max(95-S,0)-103,covered=S-100+4-Math.max(S-110,0);near(protect,Math.max(S,95)-103);assert.ok(protect>=-8);assert.ok(covered<=14);}
near(120-103,17);near(120-100+4-10,14);
for(const m of mods){for(const f of m.formulas){const h=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(h.startsWith('<math '));assert.ok(!h.includes('frac('),f.id);assert.ok(!/[\uD800-\uDFFF]/u.test(h));}assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));}
vm.runInContext(read('inline-concepts.js'),c);const entityLink=c.window.CFA_INLINE_CONCEPTS.render('reference entity','derivatives','forward-contingent-instruments',1);assert.ok(entityLink.includes('data-concept-key="d02-reference-entity"'));assert.ok(!entityLink.includes('data-concept-key="d02-credit-event"'));
const inv=JSON.parse(read('curriculum/derivatives-source-map-2027.json'));assert.equal(inv.modules.length,10);assert.equal(inv.modules.reduce((s,x)=>s+x.outcomeCount,0),22);assert.equal(inv.modules.filter(x=>x.lesson).length,10);assert.equal(inv.modules.filter(x=>x.lesson).reduce((s,x)=>s+x.outcomeCount,0),22);assert.equal(inv.modules.filter(x=>!x.lesson).reduce((s,x)=>s+x.outcomeCount,0),0);
console.log('PASS29 numerical answers;collateral deposit/VM conservation,physical/cash forward equivalence,option bounds/long-short signs,premium-date consistency,CDS settlement,matched FX/basis/debt hedges and conditional portfolio option bounds;10/10 dedicated Derivatives inventory.');
