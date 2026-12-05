// Run from any directory with: node scripts/test-decision-lab-asteron.cjs
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
process.chdir(path.resolve(__dirname,'..'));
const box={window:{},localStorage:{getItem(){return null},setItem(){}},console,Intl,Date,Map,Set};vm.createContext(box);
vm.runInContext(fs.readFileSync('decision-lab-v2-cases.js','utf8'),box);
vm.runInContext(fs.readFileSync('decision-lab-v2.js','utf8').replace('const validation=','window.test={newRun,ctx,choose,advance,clone,resolvedPlan,planReady,evaluatePlan,planFeedback,debriefDecision,choiceAvailable,reportDocument};const validation='),box);
const T=box.window.test,C=box.window.CFA_DECISION_LAB_V2_CASES.cases,D=C['asteron-capacity'];
for(const [id,err] of Object.entries(box.window.CFA_DECISION_LAB_V2.validate()))assert.equal(err.length,0,id);
const close=(a,b)=>assert(Math.abs(a-b)<.003,JSON.stringify({a,b}));
let paths=0,decisions=0,grades={};
function visit(def,run,all){
 if(run.status==='complete'){paths++;return}
 const r=def.rounds[run.currentRound],c=T.ctx(def,run);
 if(r.analysisPlan){
  const p=T.resolvedPlan(r.analysisPlan,c),ans=p.expected();
  assert(!T.planReady(run,r));
  for(const f of p.fields)assert(Number.isFinite(ans[f.id]),f.id);
  run.analysisPlans??={};run.analysisPlans[run.currentRound]={submitted:true,values:ans,modelAnswers:ans,modelFeedback:p.feedback,recommendation:r.choices[0].id,rationale:'This is a test rationale long enough for validation.'};
  assert(T.planReady(run,r));assert(T.evaluatePlan(r.analysisPlan,run.analysisPlans[run.currentRound]).every(x=>x.correct));
  assert(T.planFeedback(r,run.analysisPlans[run.currentRound]).includes('✓'));
  const wrong=T.clone(run.analysisPlans[run.currentRound]);wrong.values[p.fields[0].id]+=100;assert(!T.evaluatePlan(r.analysisPlan,wrong)[0].correct);
 }
 const choices=r.choices.filter(x=>T.choiceAvailable(x,c));
 assert(choices.length);
 for(const ch of (all?choices:choices.slice(0,1))){
  const a=T.clone(run),h=T.choose(def,a,r,ch);decisions++;
  assert(['STRONG','DEFENSIBLE','WEAK','CRITICAL'].includes(h.grade),h.grade);
  assert(!T.debriefDecision(def,h).includes('[object Object]'));
  if(def===D){
   const s=a.state,b=h.before,op=s.operational;
   assert(s.universal.cash>=0);
   close(s.financial.liquidityHeadroom,s.universal.cash-100);
   assert(op.capexPaid<=op.capexCommitted+.001);
   if(r.order===4){close(s.universal.cash,b.universal.cash+(s.universal.debt-b.universal.debt)-(op.capexPaid-b.operational.capexPaid));close(s.financial.annualInterest,b.financial.annualInterest+(s.universal.debt-b.universal.debt)*.075);close(s.financial.interestCoverage,op.ebit/s.financial.annualInterest)}
   if(r.order===5)close(s.financial.interestCoverage,184.8/s.financial.annualInterest);
   if(r.order===6)close(b.universal.cash-s.universal.cash,op.projectOverrun-b.operational.projectOverrun);
   if(r.order>=7)close(s.financial.interestCoverage,op.guidanceEbit/s.financial.annualInterest);
   const key=r.order+':'+ch.id;(grades[key]??=new Set()).add(h.grade);
   for(const v of Object.values(s).flatMap(Object.values))assert(Number.isFinite(v),JSON.stringify(s));
  }
  T.advance(def,a);visit(def,a,all);
 }
}
visit(D,T.newRun(D),true);
console.log('Asteron complete paths:',paths,'decisions',decisions);console.log('conditional grades:',Object.fromEntries(Object.entries(grades).map(([k,v])=>[k,[...v]])));
assert(paths>=6000);
for(const id of ['6:freeze','6:resequence','6:emergency'])assert(grades[id].has('STRONG'));
const before=paths;for(const d of Object.values(C))if(d!==D)visit(d,T.newRun(d),false);
console.log('Other cases passed',paths-before);
// Old in-progress states: simulate missing newly introduced fields before each new worksheet.
for(const n of [4,5,6,7,8]){
 let a=T.newRun(D);
 for(let i=1;i<n;i++){const r=D.rounds[a.currentRound];T.choose(D,a,r,r.choices[0]);T.advance(D,a)}
 for(const k of ['ebit','capexPaid','forwardDemand','projectedUtilization','paymentShortfall','delayLoss','delayCaptured','guidanceEbit'])delete a.state.operational[k];
 const r=D.rounds[a.currentRound],p=T.resolvedPlan(r.analysisPlan,T.ctx(D,a));assert(Object.values(p.expected()).every(Number.isFinite));
}
console.log('Legacy worksheet calculations passed');
