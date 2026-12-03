const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/derivative-carry-arbitrage.js','curriculum/forward-pricing-valuation.js'])vm.runInContext(read(f),c);
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
const refs=[['d04-q02',100/(1/1.05),105],['d04-q03',100*1.05**.5,102.4695076596],['d04-q04',100*(1+.05*.5),102.5],['d04-q05',110-100*1.05,5],['d04-q06',100*1.05-100,5],['d04-q11',100/1.02,98.0392156863],['d04-q12',97-95,2],['d04-q13',(100+2)*1.05-3,104.1],['d04-q16',100*Math.exp(.05+.02-.03),104.0810774192],['d04-q17',(.05+.02-Math.log(100/100))*100,7],['d04-q19',112-105,7],['d04-q20',90-105,-15],['d04-q22',3/1.05,2.8571428571],['d05-q02',100*.96*(110-105),480],['d05-q03',100*(110-105),500],['d05-q04',-100*.96*(110-105),-480],['d05-q05',100*(103-105),-200],['d05-q06',108-105/(1.04**.5),5.0390290525],['d05-q07',(102-1.95)/.98,102.0918367347],['d05-q08',1.2*1.05/1.02,1.2352941176],['d05-q09',1e6*(1.2/1.02-1.21/1.05),24089.6358543419],['d05-q13',(.98/.95-1)/.5*100,6.3157894737],['d05-q14',(1.05/1.02-1)/.5*100,5.8823529412],['d05-q15',(1.05**2/1.04-1)*100,6.0096153846],['d05-q17',1e6*.5*(.06-.04)/(1+.06*.5),9708.7378640777],['d05-q18',1e6*.5*(.02-.04)/(1+.02*.5),-9900.9900990099],['d05-q19',1e6*.5*(.06-.04),10000],['d05-q20',1e6*.06*.5-1e6*.5*(.06-.04),20000]];
for(const[id,result,expected]of refs){near(result,expected,1e-6);const q=qs.find(q=>q.id===id);assert.ok(q,id);const a=q.options[q.correct].split('|')[1].replaceAll(',','').replaceAll('−','-');near(Number(a.match(/[-+]?\d+(?:\.\d+)?/)[0]),expected,1e-5);}assert.equal(qs.filter(x=>x.type==='numerical').length,refs.length);
// Statewise delivery/cash replication,not expected-spot forecasting.
for(const ST of [0,80,90,100,105,110,120,1000]){near(ST+(110-ST)-105,5);near(105-ST+(ST-100),5);near(ST-105,ST-105);}
// Known time0storage and maturity income:repay all financed cash without counting costs twice.
const prepaid=100+2-3/1.05,F=prepaid*1.05;near(prepaid,99.1428571429);near(F,104.1);near(F+3,(100+2)*1.05);near((102-1.95)/.98-.5,101.5918367347);
// Continuous representation and implied convenience are algebraic inverses,not cash coupons.
const S=100,r=.05,u=.02,q=0,y=.03,T=1,carry=S*Math.exp((r+u-q-y)*T);near(r+u-q-Math.log(carry/S)/T,y);near(S*Math.exp((r+u-q-.07)*T),100);
// Borrow/lend asymmetry does not produce gain at an interior quote105.
assert.ok(105-100*1.06<0);assert.ok(100*1.04-105<0);
// Current new-forward and direct spot/PV methods agree for remaining half-year,not originalyear.
const D=1/Math.sqrt(1.04),newF=108/D,oldK=105;near(newF,110.1388214936);near(D*(newF-oldK),108-oldK*D);assert.notEqual(108-oldK/(1.04),108-oldK*D);
for(const df of [.96,1,1.02]){const st=108,k=105,forward=st/df;near(df*(forward-k),st-k*df);}near((103-105)*100,-200);
// FX carry uses both currencies;replication and quote-discount value are the same domestic cash.
const Dd=1/1.05,Df=1/1.02,fx=1.2,fxK=1.21,fxF=fx*Df/Dd,Q=1e6;near(Q*Dd*(fxF-fxK),Q*(fx*Df-fxK*Dd),1e-7);near(1/fxF,(1/fx)*Dd/Df);assert.notEqual(Q*(fx-fxK*Dd),Q*(fx*Df-fxK*Dd));
// Implied simple forward prices a zero-cost dated loan;rates are not zero-rate differences.
for(const [d1,d2,alpha] of [[.98,.95,.5],[1/1.02,1/1.05,.5],[1.01,1.02,.25]]){const f=(d1/d2-1)/alpha;near(-1e6*d1+1e6*(1+f*alpha)*d2,0,1e-6);near((1+f*alpha)*d2,d1);}
// Conventional advance settlement,opposite side,zero and negative fixings,and a matched separate loan.
const N=1e6,alpha=.5,K=.04;
for(const L of [-.01,.02,.04,.06,.1]){assert.ok(1+L*alpha>0);const end=N*alpha*(L-K),advance=end/(1+L*alpha);near(advance*(1+L*alpha),end,1e-7);near(advance+(-advance),0);near(N*L*alpha-end,N*K*alpha,1e-7);}
near(N*.5*(.06-.04)/(1+.06*.5),9708.7378640777);near(N*.5*(.02-.04)/(1+.02*.5),-9900.9900990099);assert.notEqual(N*.5*(.06-.04)/(1+.04*.5),N*.5*(.06-.04)/(1+.06*.5));
for(const m of mods){for(const f of m.formulas){const h=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(h.startsWith('<math '));assert.ok(!h.includes('frac('),f.id);assert.ok(!/[\uD800-\uDFFF]/u.test(h));}assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));}
assert.deepEqual(Array.from(mods[0].outcomes,x=>x.pdfPage),[23,24]);assert.deepEqual(Array.from(mods[1].outcomes,x=>x.pdfPage),[24,24]);
const fractionExponent=c.window.CFA_TEXTBOOK.formatEquation(mods[1].formulas.find(x=>x.id==='d05-effective-forward').eq);assert.ok(fractionExponent.includes('<msup>')&&fractionExponent.includes('<mfrac>'));assert.equal((fractionExponent.match(/<math /g)||[]).length,1);
const inv=JSON.parse(read('curriculum/derivatives-source-map-2027.json'));assert.equal(inv.modules.length,10);assert.equal(inv.modules.filter(x=>x.lesson).length,10);assert.equal(inv.modules.filter(x=>x.lesson).reduce((s,x)=>s+x.outcomeCount,0),22);assert.equal(inv.modules.filter(x=>!x.lesson).reduce((s,x)=>s+x.outcomeCount,0),0);
console.log('PASS28 numerical answers;statewise carry,dated income/cost conservation,carry/convenience inversion,funding region,current/PV/FX replication,single-curve dated-loan identities,FRA advance/end equivalence and benchmark hedge conditions;10/10 inventory and per-outcome source pages.');
