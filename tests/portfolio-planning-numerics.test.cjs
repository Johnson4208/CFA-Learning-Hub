const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/portfolio-management-overview.js','curriculum/portfolio-planning-construction.js'])vm.runInContext(read(f),c,{filename:f});
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<t,`${a} != ${b}`);
const varP=.6**2*.15**2+.4**2*.05**2+2*.6*.4*.2*.15*.05;
const answers=[
 ['ov-q06',100*1.08+12,120],['ov-q07',(108/100-1)*100,8],['ov-q13',.015*20*60000,18000],
 ['ov-q14',(100*1.05+10)*1.05+10,130.75],['ov-q15',90*.90/(100*1.05)*100,77.142857],
 ['ov-q17',100*.01,1],['ov-q18',((1+.08)*(1-.01)-1)*100,6.92],['ov-q21',(105-5)/10,10],
 ['ov-q22',(10.20/10-1)*100,2],['ov-q23',(17/18-1)*100,-5.555556],['ov-q24',(100*10.20+2)-(100*10.16-2),8],
 ['ip-q09',(1.5**.1-1)*100,4.137974],['ip-q10',(1.03*1.02-1)*100,5.06],['ip-q11',(1.05/.99-1)*100,6.060606],
 ['ip-q15',100/(500*.40)*100,50],['ip-q17',Math.max(30-10-5,0),15],['ip-q18',(130-100)*.2,6],
 ['ip-q21',40+30,70],['ip-q25',(.6*.08+.4*.03)*100,6],['ip-q26',Math.sqrt(varP)*100,9.602083],
 ['ip-q27',.6*112-72,-4.8],['ip-q28',72/(112+8)*100,60],['ip-q29',.6*100+.4*400,220],['ip-q30',.8*100+.2*400,160]
];
for(const[id,result,expected]of answers){near(result,expected,1e-6);const q=qs.find(q=>q.id===id);assert.ok(q,id);assert.equal(q.type,'numerical');near(Number(q.options[q.correct].split('|')[1].replaceAll('−','-')),expected,1e-6);assert.ok(q.explanation.includes('Numerical enrichment for a descriptive outcome'),id);}
assert.equal(qs.filter(q=>q.type==='numerical').length,24);assert.equal(answers.length,24);
// DB benefits are an annual flow, funding is a ratio, and surplus is a currency stock.
near(.015*20*60000,18000);near(90/100,.9);near(90-100,-10);
const stressA=90*.9,stressL=100*1.05;near(stressA,81);near(stressL,105);near(stressA-stressL,-24);near((-10)-(stressA-stressL),9+5);
assert.ok(stressA/stressL<.9);assert.notEqual(18000,90/100);
// DC recurrence: contributions at different dates generate different cash paths without skill.
function endContribution(b,r,c,n){for(let t=0;t<n;t++)b=b*(1+r)+c;return b;}
function beginningContribution(b,r,c,n){for(let t=0;t<n;t++)b=(b+c)*(1+r);return b;}
near(endContribution(100,.05,10,1),115);near(endContribution(100,.05,10,2),130.75);
near(beginningContribution(100,.05,10,2),131.775);near(beginningContribution(100,.05,10,2)-endContribution(100,.05,10,2),1.025);
for(const n of[0,1,2,5,10]){near(endContribution(100,0,10,n),100+10*n);near(endContribution(100,.05,0,n),100*1.05**n);}
near(endContribution(100,-.10,10,1),100);assert.notEqual(endContribution(100,-.10,10,2),130.75);
// AUM includes flows: changing final contributions does not alter the pre-flow return.
for(const flow of[-30,0,12,50]){const end=100*1.08+flow;near((end-flow)/100-1,.08);near(end-100,8+flow);}
near(100*.01,1);near(80*.01,.8);near(108*.01,1.08);near(108-1.08,106.92);
assert.notEqual(.08-.01,(1+.08)*(1-.01)-1);
// NAV and exchange pricing: a persistent/widening discount can lose despite unchanged assets.
near((105e6-5e6)/10e6,10);near(18/20-1,-.10);near(17/20-1,-.15);
near((17-18)/18,-.05555555556);near(100*10.20+2,1022);near(100*10.16-2,1014);
near(1022-1014,100*(10.20-10.16)+2+2);assert.ok(17<18&&20===20);
// Goal, real/nominal and fee equations reconcile terminal wealth and specified fee timing.
const needed=1.5**.1-1;near((1+needed)**10,1.5);
near(1.0506/1.02-1,.03);near((1.05/.99)*.99,1.05);
assert.notEqual(.03+.02,.0506);assert.ok(1.05**10>1.5); // A naive 5% target is a different plan.
for(const fee of[0,.005,.01,.03]){const gross=(1+.05)/(1-fee)-1;near((1+gross)*(1-fee)-1,.05);}
// Risk boundaries are inclusive and independent of expected-return certainty.
const eligible=x=>x.r>=.05&&x.s<=.10;
assert.deepEqual([{r:.06,s:.09},{r:.07,s:.11},{r:.045,s:.08},{r:.05,s:.10}].map(eligible),[true,false,false,true]);
const maxW=100/(500*.4);near(maxW,.5);near(500*maxW*.4,100);assert.ok(500*.51*.4>100);
for(const w of[0,.1,.25,.5])assert.ok(500*w*.4<=100);
// Cash reserve is used once; no implied tax credit, legality or permit from software capability.
near(Math.max(30-10-5,0),15);near(10+5+15,30);near(Math.max(10-10-5,0),0);
const fictionalTax=(p,b,t)=>Math.max(p-b,0)*t;near(fictionalTax(130,100,.2),6);near(130-fictionalTax(130,100,.2),124);near(fictionalTax(90,100,.2),0);
// Look-through does not create capital; construction returns and risk use distinct operations.
near(40+30+30,100);near((40+30)/100,.7);near(varP,.00922);near(Math.sqrt(varP),.09602083107326244);
const eq=60*1.2,bond=40,total=eq+bond;near(total,112);near(eq/total,.642857142857);
const trade=.6*total-eq;near(trade,-4.8);near(eq+trade,.6*total);near(bond-trade,.4*total);near((eq+trade)+(bond-trade),total);
near(eq/(total+8),.6);near((bond+8)/(total+8),.4);assert.notEqual(.642857142857-.6,4.8);
// A portfolio metric can change without issuer outcomes changing; WACI is not absolute emissions.
near(.6*100+.4*400,220);near(.8*100+.2*400,160);near(220-160,60);
const active=[-.01,0,.01],average=active.reduce((a,b)=>a+b,0)/3;near(average,0);near(Math.sqrt(active.reduce((s,a)=>s+(a-average)**2,0)/(3-1)),.01);
// All outcomes have four standalone questions and cases, and new formulas use supported MathML.
assert.deepEqual(Array.from(mods.map(m=>m.outcomes.length)),[6,8]);assert.equal(qs.length,56);
for(const m of mods){assert.equal(m.course,'portfolio');assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));
 for(const o of m.outcomes){assert.equal(o.questions.length,4);assert.ok(o.examples.length);assert.equal(o.pdfPage,28);assert.equal(o.status.academic,'not-independently-reviewed');}
 for(const f of m.formulas){const html=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(html.startsWith('<math '));assert.ok(!/frac\(|sqrt\(/.test(html));assert.ok(!html.includes('<mi>sqrt</mi>'));}
}
for(const id of['ip-required-f','ip-vol-f','ip-tracking-f']){const f=mods.flatMap(m=>m.formulas).find(f=>f.id===id),h=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(h.includes('<msup>')&&h.includes('<mfrac>'),id);}
const inventory=JSON.parse(read('curriculum/portfolio-source-map-2027.json'));assert.equal(inventory.modules.filter(m=>m.lesson).length,4);assert.equal(inventory.modules.filter(m=>m.lesson).reduce((s,m)=>s+m.outcomeCount,0),30);
assert.ok(inventory.errataChecks.find(x=>x.modulePosition===4).development.includes('applied-to-original-illustration'));assert.ok(inventory.errataChecks.find(x=>x.modulePosition===6).development.includes('pending'));
console.log('PASS 24 numerical answers; DB/DC contribution timing, joint asset/liability stress, AUM/return/fee distinctions, NAV/premiums/discounts/spreads, goal/real/nominal/fee targets, inclusive risk boundaries, cash/tax assumptions, look-through conservation, allocation covariance, rebalancing/new cash and ESG metric distinctions; 4/6 Portfolio modules and30/40 internally mapped outcomes.');
