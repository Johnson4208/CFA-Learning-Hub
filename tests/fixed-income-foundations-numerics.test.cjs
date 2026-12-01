const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),ctx={window:{}};vm.createContext(ctx);
const ids=['fi-instrument-features','fi-cash-flows-types','fi-issuance-trading','fi-corporate-markets','fi-government-markets','fi-prices-yields','fi-fixed-rate-yields-spreads'];
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js',...ids.map(i=>'curriculum/'+i+'.js')])vm.runInContext(read(f),ctx,{filename:f});
const mods=ctx.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),q=id=>{const x=qs.find(x=>x.id===id);assert.ok(x,id);return x},near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<=t,`${a} != ${b}`);
const pv=(flows,r,f=0)=>flows.reduce((sum,x,i)=>sum+x/(1+r)**(i+1-f),0);
function bisect(fn,lo,hi){assert.ok(fn(lo)*fn(hi)<=0);for(let i=0;i<100;i++){const mid=(lo+hi)/2;if(fn(lo)*fn(mid)<=0)hi=mid;else lo=mid;}return(lo+hi)/2;}
const zPrice=z=>3/(1+(.04+z)/2)+103/(1+(.05+z)/2)**2,zRoot=bisect(z=>zPrice(z)-99.5,.01,.02);
const refs=[
['fi1-q01',100*.06/4,1.5],['fi1-q02',200000*.97,194000],['fi1-q03',10-3,7],['fi1-q06',(70-5-20)/60*100,75],['fi1-q09',4.5*100-400,50],
['fi2-q01',50+50*.1,55],['fi2-q02',100*.1/(1-1.1**-2),57.619047619],['fi2-q03',1e6*(.03+.01)*90/360,10000],['fi2-q05',20*52,1040],['fi2-q06',100*103/100,103],['fi2-q09',60*(1-.3),42],['fi2-q10',4/(1-.25),5.333333333],
['fi3-q07',80/(80+20)*100,80],['fi3-q08',(.8*.05+.2*0)*100,4],['fi3-q13',1000*.98-5,975],['fi3-q15',2e6*(100.2-99.8)/100,8000],
['fi4-q07',100*(1-.02),98],['fi4-q08',100/98*100,102.0408163265],['fi4-q09',98*.04*30/360,.326666666667],['fi4-q10',98-96*.98,3.92],['fi4-q11',100-100.3+.5,.2],
['fi5-q05',100+20-90,30],['fi5-q06',200+30-20,210],['fi5-q07',(100-70)/50*100,60],
['fi6-q01',pv([3,3,3,103],.04),96.3701047757],['fi6-q02',3*60/180,1],['fi6-q03',97.638278-1,96.638278],['fi6-q04',10000*101.2/100,10120],['fi6-q05',100/1.05**2,90.7029478458],['fi6-q09',pv([4,104],.05),98.1405895692],['fi6-q10',pv([4,104],.03),101.9134696955],['fi6-q13',4.2+(3-2)/(4-2)*(4.6-4.2),4.4],['fi6-q14',4+(3-2)/(6-2)*(5-4),4.25],['fi6-q15',(4.181+4.196)/2,4.1885],
['fi7-q01',(1.03**2-1)*100,6.09],['fi7-q02',4*(1.03**.5-1)*100,5.9556626037],['fi7-q03',6/2,3],['fi7-q05',8/4,2],['fi7-q06',(1.02**4-1)*100,8.243216],['fi7-q07',6/95*100,6.3157894737],['fi7-q08',(107/102-1)*100,4.9019607843],['fi7-q09',Math.min(.0492552518045764,.0490196078431373)*100,4.9019607843],['fi7-q11',(.05-.035)*10000,150],['fi7-q12',(.05-.038)*10000,120],['fi7-q13',150*.01,1.5],['fi7-q14',(.04+.01)/2*100,2.5],['fi7-q15',zPrice(.01),100.0142079091],['fi7-q19',zRoot*100,1.5394850783],['fi7-q20',(4+(100-98)/2)/98*100,5.1020408163],['fi7-q21',1/100*365/90*100,4.0555555556],['fi7-q22',((100/98)**(365/367)-1)*100,2.0295826084]
];
for(const[id,result,expected]of refs){near(result,expected);const x=q(id),text=x.options[x.correct].split('|')[1].replaceAll(',','').replaceAll('−','-');const selected=Number(text.match(/[-+]?\d+(?:\.\d+)?/)?.[0]);near(selected,expected,1e-5);}
assert.equal(qs.filter(x=>x.type==='numerical').length,refs.length,'Every explicitly numerical question is independently recalculated');
// Full independent cash schedules, with balances and final repayment rather than only copied answers.
const annuity=100*.1/(1-1.1**-2);let balance=100,totalInterest=0;const payments=[];for(let t=0;t<2;t++){const interest=balance*.1,principal=annuity-interest;totalInterest+=interest;balance-=principal;payments.push(interest+principal);}near(balance,0);near(pv(payments,.1),100);near(totalInterest,15.2380952381);near(pv([60,55],.1),100);
// Between-date exponents, invoice units, carry, coupon detachment and negative-yield edge cases.
const onDate=pv([3,3,3,103],.04),full=pv([3,3,3,103],.04,1/3),AI=3/3;
near(full,97.63827790068);near(full,onDate*1.04**(1/3));near(full-AI,96.63827790068);near(full/100*1e6,976382.7790068,1e-6);
near(pv([2.5,102.5],.025),100);assert.ok(pv([100],-.01)>100);assert.ok(pv([100],-.01,.5)<pv([100],-.01,0));near(pv([100],0,.5),100);
near(pv([4,4,104],.044),98.8983373680);near((4.181+4.196)/2,4.1885);assert.equal(q('fi6-q06').options[q('fi6-q06').correct].split('|')[1],'2/3');
// Repo role signs, collateral vs cash remedies, matching waterfall and reverse-repo short costs.
const collateral=100,h=.02,L=collateral*(1-h),interest=L*.04*30/360;near(L+interest,98.3266666667);near(1-1/(100/98),h);near(L/.98-96,4);near(L-96*.98,3.92);near(-100+100+100.5-100.3,.2);near(-100+100+100.5-101,-.5);near(12-3-5,4);
// Call YTM solved independently from all contractual receipts, and EAR equivalence restored.
const ytm=bisect(y=>pv([6,106],y)-102,0,.1);near(ytm,.0492552518045764);near(pv([107],107/102-1),102);const quarterly=4*(1.03**.5-1);near((1+quarterly/4)**4,1.03**2);near(zPrice(zRoot),99.5);near(zPrice(.02),99.06422349696);
near(bisect(y=>pv([4,104],y)-98,0,.1)*100,5.07678009277);
// The full official source inventory resolves only developed stable IDs and exposes pending work.
const inv=JSON.parse(read('curriculum/fixed-income-source-map-2027.json'));assert.equal(inv.modules.length,19);assert.equal(inv.modules.reduce((n,m)=>n+m.outcomeCount,0),51);assert.ok(inv.sources.errata.title.includes('December 2026'));assert.equal(inv.sources.errata.pages,47);
for(const[i,row]of inv.modules.entries()){if(i<7){assert.equal(row.lesson,ids[i]);const m=mods.find(x=>x.id===row.lesson);assert.equal(m.moduleTitle,row.title);assert.equal(m.outcomes.length,row.outcomeCount);assert.equal(m.pdfPage,row.pdfPage);assert.ok(read('index.html').includes('curriculum/'+row.lesson+'.js'));}else if(i<13){assert.ok(fs.existsSync(path.join(root,'curriculum',row.lesson+'.js')));assert.equal(row.development,'developed-and-internally-mapped');}else{assert.equal(row.lesson,null);assert.equal(row.development,'pending-dedicated-module');}}
assert.equal(mods.reduce((n,m)=>n+m.outcomes.length,0),17);
// Formula markup and alias guards prevent misleading concept navigation.
for(const m of mods)for(const f of m.formulas){const html=ctx.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(html.startsWith('<math '));assert.ok(!html.includes('frac('));assert.ok(!/[\uD800-\uDFFF]/u.test(html));assert.ok(!/[ₕₙₒₓ]/u.test(f.eq));}
const concepts=mods.flatMap(m=>m.concepts);for(const[id,alias]of [['fi2-eurobond','foreign bond'],['fi4-margin','initial margin ratio'],['fi5-sovereign','nợ công'],['fi7-z','spot curve']])assert.ok(!concepts.find(c=>c.id===id).aliases.includes(alias));
vm.runInContext(read('curriculum/fixed-income-decisions.js'),ctx);const bank=ctx.window.CFA_DECISION_EXTRA['fixed-income'];assert.equal(Object.keys(bank).length,7);
const error=(truth,choices)=>choices.map(x=>-Math.abs(truth-x)||0);
const errorVectors=[error(1e6*.06/4,[15000,14700,60000]),error(1e6*(.04+.01)*90/360,[12500,10000,50000]),error(2e6*.4/100,[8000,4000,800]),error(98000-96000*.98,[3920,4000,2000]),error(100000+20000-90000,[30000,10000,20000]),error(full*1e4,[full*1e4,(full-1)*1e4,(full+1)*1e4]),error(100000*(1.03**2-1),[6090,6000,3000])];
for(const[i,id]of ids.entries()){const x=bank[id][0];assert.equal(x.decision.correct,0);x.decision.options.forEach((o,j)=>near(o.delta,errorVectors[i][j],1e-7));for(const o of x.decision.options)assert.ok(o.metric.includes('reconciliation error'));assert.ok(x.item.context.includes('USD')||x.item.context.includes('$'));}
console.log(`PASS ${refs.length} independently recomputed numerical answers; amortization, cash entitlement, carry, repo signs/margins, YTC/YTM/Z roots, 19-module inventory and 7 decision scenarios.`);
// The user-visible Formula Library must show authored examples for supplementary rows and
// their stable primary aliases; a missing application dictionary entry must not hide them.
ctx.state={lang:'en'};vm.runInContext(read('formula-library-data.js'),ctx);ctx.window.CFA_MODULE_REGISTRY.attachFormulas();
vm.runInContext(read('formula-library.js').replace('window.CFA_FORMULA_LIBRARY={render};','window.CFA_FORMULA_LIBRARY={render,buildIndex,applicationMarkup};'),ctx);
const lib=ctx.window.CFA_FORMULA_LIBRARY,cs=[{id:'fixed-income',title:'Trái phiếu|Fixed Income',levels:['I'],units:mods.map((m,index)=>({id:m.id,index,title:m.title,levels:['I']}))}],entries=lib.buildIndex(cs,ctx.window.CFA_TEXTBOOK,ctx.window.CFA_FORMULA_DATA);
for(const lang of ['vi','en']){ctx.state.lang=lang;for(const m of mods)for(const f of m.formulas){const entry=entries.find(x=>x.id===f.id),markup=lib.applicationMarkup(entry),example=f.example.split('|')[lang==='en'?1:0];assert.ok(markup.includes(example.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')),f.id+'/'+lang);assert.ok(entry.dedicatedModule);}for(const m of mods){const primary=entries.find(x=>x.id==='fixed-income/'+m.id);assert.equal(primary.example,m.formulas[0].example);assert.ok(lib.applicationMarkup(primary).length>0);}}
console.log('PASS all authored Fixed Income formula examples visible in both languages with primary IDs preserved.');
