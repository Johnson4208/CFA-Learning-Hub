const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['course-textbook.js','concept-depth.js','curriculum/registry.js','curriculum/behavioral-biases-individuals.js','curriculum/introduction-risk-management.js'])vm.runInContext(read(f),c,{filename:f});
const mods=c.window.CFA_CURRICULUM_MODULES,qs=mods.flatMap(m=>m.questions),near=(a,b,t=1e-8)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<t,`${a} != ${b}`);
const variance=(a,b,sa,sb,rho)=>a*a*sa*sa+b*b*sb*sb+2*a*b*rho*sa*sb;
const v=variance(.6,.4,.2,.1,.25),s=Math.sqrt(v),numA=.6*(.6*.2**2+.4*.25*.2*.1),numB=.4*(.4*.1**2+.6*.25*.2*.1);
const answers=[
 ['bh-q08',80/(80+180)*100,30.769231],['bh-q10',(100/80-1)*100,25],['bh-q11',1000*(.12-.03),90],
 ['bh-q12',(.9*.10+.1*(-.20))*100,7],['bh-q13',.5*20+.5*(-2*20),-10],['bh-q14',((.8-1)**2+(.8-0)**2)/2,.34],
 ['rm-q15',30/(300*.25)*100,40],['rm-q17',v,.0184],['rm-q18',numA/v*100,84.782609],
 ['rm-q21',.02*.60*100,1.2],['rm-q22',Math.max(90-100*(1-.20),0),10],
 ['rm-q23',Math.sqrt(.03**2+.08**2+2*.25*.03*.08)*100,9.219544],
 ['rm-q25',4,4],['rm-q26',10,10],['rm-q27',Math.min(50,.8*Math.max(70-10,0)),48],['rm-q28',100*(50-42),800]
];
for(const[id,result,expected]of answers){near(result,expected,1e-6);const q=qs.find(q=>q.id===id);assert.ok(q,id);assert.equal(q.type,'numerical');near(Number(q.options[q.correct].split('|')[1].replaceAll('−','-')),expected,1e-6);assert.ok(q.explanation.includes('Numerical enrichment for a descriptive outcome'),id);}
assert.equal(qs.filter(q=>q.type==='numerical').length,16);assert.equal(qs.length,58);
// Natural frequencies distinguish positive predictive value from sensitivity and specificity.
const TP=80,FP=180,FN=20,TN=720;near(TP+FP+FN+TN,1000);near(TP/(TP+FN),.8);near(FP/(FP+TN),.2);
near(TP/(TP+FP),(.8*.1)/(.8*.1+.2*.9));assert.notEqual(TP/(TP+FP),.8);
for(const loss of[.1,.2,.4,.5]){const after=100*(1-loss),recovery=100/after-1;near(after*(1+recovery),100);assert.ok(recovery>loss);}
near(.5*20+.5*(-20),0);near(.5*20+.5*(-2*20),-10);assert.notEqual(0,-10);
const brier=(p,o)=>p.reduce((a,x,i)=>a+(x-o[i])**2,0)/p.length;
near(brier([.8,.8],[1,0]),.34);near(brier([1,0],[1,0]),0);near(brier([0,1],[1,0]),1);assert.ok(brier([.8,.8],[1,0])>=0);
near(.9*.1+.1*(-.2),.07);near(1000*.12-1000*.03,90);
// Capital weights and volatility shares differ. Euler allocation reconciles and matches sensitivity.
near(v,.0184);near(numA,.0156);near(numB,.0028);near(numA+numB,v);near(numA/s+numB/s,s);
near(numA/v,.8478260869565);near(numB/v,.1521739130435);near(numA/v+numB/v,1);
const eps=1e-6,derivative=(Math.sqrt(variance(.6+eps,.4,.2,.1,.25))-Math.sqrt(variance(.6-eps,.4,.2,.1,.25)))/(2*eps);near(.6*derivative,numA/s,1e-8);
const hedgeV=variance(.2,.8,.2,.1,-.8),hedgeS=Math.sqrt(hedgeV),negativeRC=.2*(.2*.04+.8*(-.016))/hedgeS,otherRC=.8*(.8*.01+.2*(-.016))/hedgeS;
assert.ok(negativeRC<0&&hedgeV>0);near(negativeRC+otherRC,hedgeS);assert.notEqual(numA/v,.6);
near(300*.4*.25,30);near(300*.6*.25,45);near(45-30,15);
// EL is a mean, not the default loss. Haircut cash and solvency are different questions.
near(.98*0+.02*60,1.2);near(100*.6,60);assert.ok(60>1.2);
near(500-450,50);near(100*(1-.2),80);near(90-80,10);assert.ok(500>450&&80<90);
// Exact currency return includes the product; additive volatility omits it by assumption.
near(1.04*.94-1,-.0224);assert.notEqual(.04-.06,1.04*.94-1);
near(.03**2+.08**2+2*.25*.03*.08,.0085);near(Math.sqrt(.0085),.092195444572929);
// Quantiles use a declared discrete convention; ES consumes the worst specified probability mass.
function quantile(rows,confidence){let sum=0;for(const x of [...rows].sort((a,b)=>a.loss-b.loss)){sum+=x.p;if(sum+1e-12>=confidence)return x.loss;}throw Error('Insufficient probability');}
function expectedShortfall(rows,confidence){const target=1-confidence;let remaining=target,total=0;for(const x of [...rows].sort((a,b)=>b.loss-a.loss)){const used=Math.min(remaining,x.p);total+=used*x.loss;remaining-=used;if(remaining<=1e-12)break;}assert.ok(remaining<=1e-12);return total/target;}
const rows=[-6,-5,-4,-3,-2,-1,0,1,4,10].map(loss=>({loss,p:.1}));near(rows.reduce((n,x)=>n+x.p,0),1);
near(quantile(rows,.9),4);near(expectedShortfall(rows,.9),10);near(quantile(rows,.8),1);near(expectedShortfall(rows,.8),7);
near(quantile(rows,.85),4);near(expectedShortfall(rows,.85),8);near((4+10)/2,7);assert.notEqual(expectedShortfall(rows,.9),7);
near(expectedShortfall([{loss:0,p:.9},{loss:10,p:.1}],.95),10);assert.ok(rows.some(x=>x.loss>quantile(rows,.9)));
// Insurance payout and retained loss conserve the covered loss; premium is separate.
function payment(L){return Math.min(50,.8*Math.max(L-10,0));}
for(const L of[0,5,10,20,40,70,100,200]){const pay=payment(L),retained=L-pay;near(pay+retained,L);assert.ok(pay>=0&&pay<=50&&pay<=L&&retained>=0);}
near(payment(70),48);near(70-payment(70)+2,24);near(payment(100),50);near(100-payment(100)+2,52);
assert.ok(52>2);near(payment(5),0);
// Matching one-for-one hedge offsets terminal price changes, not interim cash or mismatched basis.
near(100/10,10);for(const terminal of[30,40,50,60])near(100*(terminal-50)+100*(50-terminal),0);
near(100*(40-50)+100*(50-42),-200);near(100*(50-60),-1000);near(100*(60-50),1000);
// Scope, conceptual vocabulary, independent question data, rendered math and honest validation state.
assert.deepEqual(Array.from(mods.map(m=>m.outcomes.length)),[3,7]);
const fifteen=['conservatism','confirmation','represent','control','hindsight','anchor','mental','framing','availability','loss','confidence','selfcontrol','status','endowment','regret'];
for(const key of fifteen)assert.ok(mods[0].concepts.some(c=>c.id==='bh-'+key+'-c'),key);
assert.ok(mods[0].sections.find(x=>x.id==='bh-diagnose').text.includes('overconfidence'));
for(const m of mods){assert.equal(m.course,'portfolio');assert.ok(read('index.html').includes('curriculum/'+m.id+'.js'));
 for(const o of m.outcomes){assert.ok(o.questions.length>=4);assert.ok(o.examples.length);assert.equal(o.pdfPage,28);assert.equal(o.status.academic,'not-independently-reviewed');}
 for(const f of m.formulas){const h=c.window.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(h.startsWith('<math '));assert.ok(!/frac\(|sqrt\(/.test(h));assert.ok(!h.includes('<mi>sqrt</mi>'));}
}
const inv=JSON.parse(read('curriculum/portfolio-source-map-2027.json'));assert.equal(inv.modules.filter(x=>x.lesson).length,6);assert.equal(inv.modules.reduce((n,x)=>n+x.outcomeCount,0),40);
assert.ok(inv.errataChecks.find(x=>x.modulePosition===6).development.includes('applied-to-original-teaching'));assert.ok(mods[1].examples.find(x=>x.id==='rm-case-fx').answer.includes('local Treasury 4%'));
console.log('PASS 16 numerical answers; Bayes frequencies, recovery, subjective-value units, Brier, Euler contributions/negative hedges, tolerance, credit means, cash gaps, exact FX versus approximate volatility, discrete VaR/ES tail mass, insurance conservation and hedge/basis/margin identities. All six Portfolio modules developed with 40 internally mapped outcomes; academic validation remains pending.');
