const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/portfolio-risk-return-part-1.js','curriculum/portfolio-risk-return-part-2.js'])vm.runInContext(read(f),c,{filename:f});
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<t,`${a} != ${b}`);
const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;
const cov=(a,b)=>a.reduce((s,x,i)=>s+(x-mean(a))*(b[i]-mean(b)),0)/(a.length-1);
const variance=(w,a,b,rho)=>w*w*a*a+(1-w)**2*b*b+2*w*(1-w)*rho*a*b;
const utility=(r,s,A)=>r-.5*A*s*s;
const a=[.1,0,.2],b=[0,.1,.05],p=a.map((x,i)=>.5*x+.5*b[i]);
const gmv=(a,b,rho)=>(b*b-rho*a*b)/(a*a+b*b-2*rho*a*b);
const sharpe=(.12-.02)/.20,m2=.02+sharpe*.15,capm=.02+1.2*(.10-.02);
const answers=[
 ['p1-q05',utility(.10,.20,4)*100,2],['p1-q06',utility(.07,.10,4)*100,5],
 ['p1-q09',(.10-.02)/(4*.20**2)*100,50],['p1-q10',(.02+.5*(.10-.02))*100,6],['p1-q11',Math.sqrt(.5**2*.20**2)*100,10],
 ['p1-q13',mean(a)*100,10],['p1-q14',cov(a,a),.01],['p1-q15',cov(a,b),-.0025],['p1-q16',cov(a,b)/Math.sqrt(cov(a,a)*cov(b,b)),-.5],
 ['p1-q17',(.6*.10+.4*(-.05))*100,4],['p1-q18',Math.sqrt(variance(.5,.2,.1,.5))*100,13.228757],['p1-q19',Math.sqrt(cov(p,p))*100,4.330127],
 ['p1-q21',Math.sqrt(variance(.5,.2,.1,0))*100,11.180340],['p1-q22',Math.sqrt(variance(.5,.2,.1,-1))*100,5],
 ['p1-q25',gmv(.2,.1,.25)*100,12.5],['p1-q26',Math.sqrt(variance(gmv(.2,.1,.25),.2,.1,.25))*100,9.682458],
 ['p2-q01',(.02+1.5*(.10-.02))*100,14],['p2-q02',Math.sqrt(1.5**2*.20**2)*100,30],['p2-q03',(1.5*.10-.5*.04)*100,13],
 ['p2-q06',(.10-.02)/.15,.533333],['p2-q11',1.2**2*.20**2+.18**2,.09],['p2-q13',(.01+1.2*(-.05)+.02)*100,-3],
 ['p2-q17',.048/.04,1.2],['p2-q18',.8*.30/.20,1.2],['p2-q19',.6*1.5+.4*.5,1.1],['p2-q24',(.10-.02)*100,8],
 ['p2-q25',capm*100,11.6],['p2-q26',(.02+1.2*.08)*100,11.6],['p2-q27',(.02-.5*.08)*100,-2],['p2-q28',(.02+1*(.10-.02))*100,10],
 ['p2-q29',(.13-capm)*100,1.4],['p2-q33',sharpe,.5],['p2-q34',(.12-.02)/1.2,.083333],['p2-q35',(.12-capm)*100,.4],['p2-q36',(m2-.10)*100,-.5]
];
for(const[id,result,expected]of answers){
 near(result,expected,1e-6);const q=qs.find(q=>q.id===id);assert.ok(q,id);assert.equal(q.type,'numerical');
 near(Number(q.options[q.correct].split('|')[1].replaceAll('−','-')),expected,1e-6);
 const required=id.startsWith('p1-')?[4,5]:[5,7,9];if(!required.includes(q.los))assert.ok(q.explanation.includes('Numerical enrichment for a descriptive outcome'),id);
}
assert.equal(qs.filter(q=>q.type==='numerical').length,answers.length);assert.equal(answers.length,35);
// Independently compute sample statistics, probability moments and direct portfolio observations.
near(mean(a),.1);near(mean(b),.05);near(cov(a,a),.01);near(cov(b,b),.0025);near(cov(a,b),-.0025);
near(mean(p),.075);near(cov(p,p),.001875);near(cov(p,p),.25*cov(a,a)+.25*cov(b,b)+.5*cov(a,b));
near(a.reduce((s,x)=>s+(x-mean(a))**2/3,0),.01*2/3);assert.ok(!Number.isFinite(0/Math.sqrt(0*.01)));
// Risk and currency depend on weights, correlation and quote direction; exact return != volatility approximation.
for(const w of[0,.1,.3,.5,.9,1]){
 near(Math.sqrt(variance(w,.2,.1,1)),w*.2+(1-w)*.1);
 near(Math.sqrt(variance(w,.2,.1,-1)),Math.abs(w*.2-(1-w)*.1));
 for(const rho of[-1,-.3,0,.3,1])assert.ok(variance(w,.2,.1,rho)>=-1e-14);
}
near(variance(1/3,.2,.1,-1),0);assert.ok(variance(.5,.2,.1,-1)>0);
near((1+.10)*(1+.05)-1,.155);near((1+.05)*(1/(1+.05)),1);
near(Math.sqrt(.05**2+.10**2+2*.2*.05*.10),.12041594578792296);
near(Math.sqrt(.04**2+.09**2+2*.33*.04*.09),.109890854944354);
// GMV is the minimum for the specified opportunity set, not necessarily maximum utility.
const w=gmv(.2,.1,.25),v=variance(w,.2,.1,.25);near(w,.125);near(v,.009375);near(w*.12+(1-w)*.06,.0675);
for(let i=-100;i<=200;i++)assert.ok(variance(i/100,.2,.1,.25)>=v-1e-12);
near(gmv(.2,.1,.75),-.25);for(let i=0;i<=100;i++)assert.ok(variance(i/100,.2,.1,.75)>=variance(0,.2,.1,.75)-1e-12);
near(.1**2+.1**2-2*.1*.1,0);assert.ok(!Number.isFinite(gmv(.1,.1,1)));
// Utility first-order optimum on a given CAL and constrained feasible alternatives.
const y=(.10-.02)/(4*.20**2),u=z=>utility(.02+z*(.10-.02),Math.abs(z)*.20,4);near(y,.5);near(u(y),.04);
for(let i=-100;i<=200;i++)assert.ok(u(y)>=u(i/100)-1e-12);near(u(0),.02);near(u(1),.02);
const bound=.3;for(let i=0;i<=30;i++)assert.ok(u(bound)>=u(i/100)-1e-12);
assert.ok(utility(.07,.10,4)>utility(.10,.20,4)); // Separate alternatives, not proof about the CAL opportunity set.
// Levered equity reconciles cash and funding, with volatility scaling by absolute signed weight.
near((150*.10-50*.02)/100,.14);near((150*.10-50*.04)/100,.13);near(Math.sqrt((-1.5)**2*.2**2),.3);
// Raw and excess intercepts differ even for constant rf. Residual variance is conditional on orthogonality.
const raw=.01,beta=1.2,rf=.02,rm=-.05,eps=.02,ri=raw+beta*rm+eps;
near(ri,-.03);const alphaExcess=raw-(1-beta)*rf;near(ri-rf,alphaExcess+beta*(rm-rf)+eps);
near(1.2**2*.2**2+.18**2,.09);near(1.2**2*.2**2/.09,.64);assert.ok(.24+.18!==.30);
near(.8*.3*.2,.048);near(.048/.2**2,1.2);assert.ok(1.2>1); // A beta above one is valid, a probability above one is not.
// Appraisal denominators and units differ; matching total volatility need not match beta.
near(capm,.116);near(sharpe,.5);near((.10-rf)/.15,.5333333333);
near((.12-rf)/1.2,.083333333333);near(.12-capm,.004);near(m2,.095);near(m2-.10,-.005);
near(.75*.12+.25*.02,m2);near(.75*.20,.15);assert.ok(.12-capm>0&&m2-.10<0);
assert.ok(!Number.isFinite((.12-rf)/0));near(.02+0*.08,.02);near(.02+1*.08,.10);
assert.ok(mods[0].formulas.find(f=>f.id==='p1-sample-cov-f').eq.includes('(R_Bt−μ_B)'));
const standalone=qs.find(q=>q.id==='p1-q26').question;assert.ok(standalone.includes('σA=20%')&&standalone.includes('σB=10%')&&standalone.includes('correlation 0.25'));
// Source inventory and emitted formulas: physical pages, every LOS and no invented academic approval.
const inv=JSON.parse(read('curriculum/portfolio-source-map-2027.json'));
assert.deepEqual(inv.modules.map(m=>m.outcomeCount),[7,9,6,8,3,7]);assert.equal(inv.modules.reduce((n,m)=>n+m.outcomeCount,0),40);
assert.equal(inv.modules.filter(m=>m.lesson).length,4);assert.equal(inv.modules.filter(m=>m.lesson).reduce((n,m)=>n+m.outcomeCount,0),30);
assert.deepEqual(Array.from(mods[0].outcomes.map(o=>o.pdfPage)),[27,27,27,27,27,27,27]);
assert.deepEqual(Array.from(mods[1].outcomes.map(o=>o.pdfPage)),[27,27,27,27,27,28,28,28,28]);
for(const m of mods){assert.equal(m.course,'portfolio');assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));
 for(const f of m.formulas){const h=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(h.startsWith('<math '));assert.ok(!h.includes('frac('),f.id);assert.ok(!h.includes('<mi>sqrt</mi>'),f.id);assert.ok(!h.includes('<mo>̄</mo>'),f.id);if(['p1-vol-f','p1-cal-vol-f','p1-fx-vol-f','p2-mix-vol-f'].includes(f.id))assert.ok(h.includes('<mfrac>')&&h.includes('<msup>'),f.id);}
 for(const o of m.outcomes){assert.ok(o.examples.length);assert.equal(o.questions.length,4);assert.equal(o.status.academic,'not-independently-reviewed');}}
console.log('PASS 35 numerical answers; sample/probability moments, paired covariance, direct portfolio risk, correlation endpoints, GMV constraints/degeneracy, utility optimality, exact FX return/first-order volatility, levered funding, raw/excess intercepts, beta/factor variance, CAPM and Sharpe/Treynor/Jensen/M² unit checks; First two Portfolio module numerics retained; inventory now 4/6 modules, 30/40 internal outcome mappings.');
